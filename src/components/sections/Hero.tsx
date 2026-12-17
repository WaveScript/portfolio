import { heroStack } from '../../data/content'
import { site } from '../../data/site'
import { goTo } from '../../lib/scroll'
import { Icon } from '../ui/Icon'

export function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-16 outline-none md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_34rem_at_85%_5%,rgb(139_108_240/0.22),transparent_70%),radial-gradient(40rem_30rem_at_0%_100%,rgb(139_108_240/0.08),transparent_70%)]" />
      <div className="shell relative">
        <p className="rise flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          {site.available && (
            <span className="inline-flex items-center gap-2 text-paper">
              <span className="size-2 rounded-full bg-violet shadow-[0_0_0_4px_rgb(139_108_240/0.22)]" />
              {site.availability}
            </span>
          )}
          <span>Based in {site.location}</span>
        </p>
        <h1 id="hero-title" className="rise mt-7 max-w-[17ch] text-[clamp(2.75rem,7.6vw,5.75rem)] leading-[0.98] tracking-[-0.045em]" style={{ animationDelay: '80ms' }}>
          Designing &amp; Building Digital Experiences.
        </h1>
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div className="rise min-w-0" style={{ animationDelay: '180ms' }}>
            <p className="max-w-md text-lg leading-relaxed text-muted">
              <span className="text-paper">Frontend Developer.</span> I'm Jennifer, passionate about transforming ideas into beautiful, responsive and functional web experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-primary" href="#projects" onClick={goTo('projects')}>Explore My Work</a>
              <a className="btn btn-ghost" href="#contact" onClick={goTo('contact')}>Contact Me</a>
              <a className="btn btn-ghost" href={site.cv.href} download={site.cv.fileName}>Download CV <Icon name="down" /></a>
            </div>
            <ul aria-label="Main technologies" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              {heroStack.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
          </div>
          <div className="rise min-w-0" style={{ animationDelay: '300ms' }}>
<img src="/hero.png" alt="Estalytix dashboard" className="w-full rounded-2xl border border-white/15" />          </div>
        </div>
      </div>
    </section>
  )
}
