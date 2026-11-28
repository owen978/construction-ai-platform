#!/usr/bin/env node
/**
 * sync-guides.mjs: update only the fields of a guide whose Markdown changed,
 * after checking the live row still matches the Markdown it was edited from.
 *
 * Usage:  node scripts/sync-guides.mjs [--base=<git ref>] [--keep-date] [--apply] <file.md> [...]
 *
 * publish-guide.mjs overwrites every field of the row. This script instead:
 *   1. reads each file as it is now and as it was at --base (default: the
 *      merge base with origin/main, i.e. before this branch's edits);
 *   2. lists the fields that differ between the two versions;
 *   3. refuses the file if the live row no longer holds the --base value of
 *      any of those fields (someone changed it since: compare by hand first);
 *   4. runs the same search checks as publish-guide.mjs;
 *   5. with --apply, writes only the changed fields. --keep-date then puts
 *      content_updated_at back, so a label or wording fix doesn't show a new
 *      "Last updated" date. Leave it off when the content was genuinely revised.
 *
 * Without --apply it only reports what it would do.
 */

import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { checkPage, reportChecks } from './lib/seo-checks.mjs'

const FIELDS = ['title', 'description', 'content', 'difficulty', 'reading_time_minutes', 'meta_title', 'meta_description', 'featured', 'sort_order']

const env = Object.fromEntries(
  readFileSync('.env.local', 'utf8').split('\n').filter((l) => /^[A-Z0-9_]+=/.test(l)).map((l) => {
    const i = l.indexOf('=')
    return [l.slice(0, i), l.slice(i + 1).replace(/^["']|["']$/g, '').trim()]
  }),
)
const key = env.SUPABASE_SERVICE_ROLE_KEY
const headers = { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=representation' }

const args = process.argv.slice(2)
const apply = args.includes('--apply')
const keepDate = args.includes('--keep-date')
const baseArg = args.find((a) => a.startsWith('--base='))
const base = baseArg ? baseArg.slice(7) : execFileSync('git', ['merge-base', 'HEAD', 'origin/main'], { encoding: 'utf8' }).trim()
const files = args.filter((a) => !a.startsWith('--'))
if (!files.length) {
  console.error('Usage: node scripts/sync-guides.mjs [--base=<ref>] [--keep-date] [--apply] <file.md> [...]')
  process.exit(1)
}

// Same parser as publish-guide.mjs, so the values match what it would store.
function parse(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) throw new Error('missing frontmatter')
  const data = {}
  for (const line of match[1].split('\n')) {
    const m = line.match(/^([a-z_]+):\s*(.*)$/i)
    if (!m) continue
    const value = m[2].trim().replace(/^["']|["']$/g, '')
    data[m[1]] = value === 'true' ? true : value === 'false' ? false : /^\d+$/.test(value) ? parseInt(value, 10) : value
  }
  data.content = match[2].trim()
  return data
}

let failed = 0
for (const file of files) {
  const now = parse(readFileSync(file, 'utf8'))
  let then
  try {
    then = parse(execFileSync('git', ['show', `${base}:${file}`], { encoding: 'utf8' }))
  } catch {
    console.log(`REFUSED ${file}: not in ${base}; publish new guides with publish-guide.mjs`)
    failed++
    continue
  }
  if (now.slug !== then.slug) { console.log(`REFUSED ${file}: slug changed`); failed++; continue }

  const changed = FIELDS.filter((f) => (now[f] ?? null) !== (then[f] ?? null))
  if (!changed.length) { console.log(`unchanged ${now.slug}`); continue }

  const url = `${env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/guides?slug=eq.${now.slug}`
  const row = (await (await fetch(`${url}&select=${FIELDS.join(',')},content_updated_at`, { headers })).json())[0]
  if (!row) { console.log(`MISSING ${now.slug}`); failed++; continue }

  const drifted = changed.filter((f) => (row[f] ?? null) !== (then[f] ?? null))
  if (drifted.length) {
    console.log(`REFUSED ${now.slug}: live ${drifted.join(', ')} no longer match ${base.slice(0, 7)}; compare by hand`)
    failed++
    continue
  }

  const checks = checkPage({ kind: 'guide', title: now.title ?? '', metaTitle: now.meta_title ?? null, description: now.description ?? null, metaDescription: now.meta_description ?? null, body: now.content })
  if (!reportChecks(file, checks)) { failed++; continue }

  if (!apply) { console.log(`would set ${now.slug}: ${changed.join(', ')}${keepDate ? ' (keeping its date)' : ''}`); continue }

  const res = await fetch(url, { method: 'PATCH', headers, body: JSON.stringify({ ...Object.fromEntries(changed.map((f) => [f, now[f] ?? null])), updated_at: new Date().toISOString() }) })
  if (!res.ok) { console.log(`FAILED ${now.slug}: ${res.status} ${await res.text()}`); failed++; continue }
  let after = (await res.json())[0]
  if (keepDate && after.content_updated_at !== row.content_updated_at) {
    const back = await fetch(url, { method: 'PATCH', headers, body: JSON.stringify({ content_updated_at: row.content_updated_at }) })
    after = (await back.json())[0]
  }
  console.log(`${res.status} ${now.slug}: ${changed.join(', ')}; date ${after.content_updated_at === row.content_updated_at ? 'kept' : 'moved'}`)
}
process.exit(failed ? 1 : 0)
