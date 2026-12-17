import { navLinks, site } from '../../data/site'
import { goTo } from '../../lib/scroll'
import { Icon } from '../ui/Icon'
import { SocialLinks } from '../ui/SocialLinks'
import { Wordmark } from '../ui/Wordmark'

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="shell flex flex-col gap-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="max-w-xs">
            <Wordmark />
            <p className="mt-3 text-sm leading-relaxed text-muted">
              The portfolio of {site.name}, a frontend developer in {site.location}.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {[...navLinks, { id: 'contact', label: 'Contact' }].map((link) => (
                <li key={link.id}>
                  <a className="inline-block py-2 text-sm text-muted hover:text-paper" href={`#${link.id}`} onClick={goTo(link.id)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <SocialLinks />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a href="#home" onClick={goTo('home')} className="btn btn-ghost">
            Back to top <Icon name="up" />
          </a>
        </div>
      </div>
    </footer>
  )
}
