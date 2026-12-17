import { services } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

export function Services() {
  return (
    <section id="services" aria-label="What I do" className="section bg-charcoal">
      <div className="shell">
        <SectionHeading title="What I do" intro="Frontend work for teams and freelance clients." />
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <li key={service.title} className={`p-7 transition-colors hover:bg-raised ${i === 0 ? 'bg-raised sm:col-span-2' : 'bg-ink'}`}>
              <h3 className={i === 0 ? 'text-2xl' : 'text-lg'}>{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{service.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
