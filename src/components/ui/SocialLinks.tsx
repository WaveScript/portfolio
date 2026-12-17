import { site } from '../../data/site'
import { Icon } from './Icon'

export function SocialLinks({ className = '' }: { className?: string }) {
  const links = [
    { label: 'Email', href: site.email && `mailto:${site.email}` },
    { label: 'GitHub', href: site.socials.github },
    { label: 'LinkedIn', href: site.socials.linkedin },
    { label: 'X', href: site.socials.x },
  ].filter((link) => link.href)

  if (!links.length) return null

  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {links.map((link) => (
        <li key={link.label}>
          <a className="btn btn-ghost" href={link.href} {...(link.label !== 'Email' && { target: '_blank', rel: 'noreferrer' })}>
            {link.label}
            <Icon name="arrow" />
          </a>
        </li>
      ))}
    </ul>
  )
}
