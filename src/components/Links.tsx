import { type Link } from '../data/content'

export function Links ({ links }: { links: Link[] }): JSX.Element | null {
  if (links.length === 0) return null

  return (
    <p className="links">
      {links.map(({ label, href }) => (
        <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>
      ))}
    </p>
  )
}
