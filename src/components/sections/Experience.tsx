import { timeline } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  return (
    <section id="experience" tabIndex={-1} aria-label="Experience and education" className="section outline-none">
      <div className="shell grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading title="Experience and education" />
        <ol className="ml-2 border-l border-white/15">
          {timeline.map((item) => (
            <li key={item.title} className="relative pb-12 pl-8 last:pb-0">
              <span aria-hidden="true" className="absolute top-1.5 -left-[6.5px] size-3 rounded-full border-2 border-violet bg-ink" />
              <p className="text-sm text-lilac">{[item.kind, item.period].filter(Boolean).join(', ')}</p>
              <h3 className="mt-2 text-2xl tracking-tight">{item.title}</h3>
              <p className="mt-1">{item.place}</p>
              <p className="mt-3 max-w-lg leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
