import Link from 'next/link'

/**
 * Plain text with Markdown-style [anchor](href) links, for one-paragraph
 * copy such as a page body's opening answer. Internal links use next/link.
 */
export function InlineLinks({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g)
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
        if (!m) return part
        const [, anchor, href] = m
        const className = 'font-semibold text-primary hover:underline'
        return href.startsWith('/') ? (
          <Link key={i} href={href} className={className}>{anchor}</Link>
        ) : (
          <a key={i} href={href} className={className} target="_blank" rel="noopener noreferrer">{anchor}</a>
        )
      })}
    </>
  )
}
