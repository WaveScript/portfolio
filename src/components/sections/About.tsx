import { highlights } from '../../data/content'
import { Reveal } from '../ui/Reveal'

export function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="section outline-none">
      <div className="shell grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal>
          <h2 id="about-title" className="text-4xl leading-[1.1] tracking-[-0.03em] sm:text-5xl">
            I care how a product feels to use, and how its code reads.
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed">
            Hello, I'm Jennifer. I'm a frontend developer interested in building intuitive, accessible and visually appealing digital products.
          </p>
          <p className="mt-4 max-w-lg leading-relaxed text-muted">
            I build with React and TypeScript, creating responsive interfaces from reusable components and connecting them to APIs. I'm looking for remote and hybrid roles, and I take on freelance projects.
          </p>
        </Reveal>
        <dl className="grid content-start gap-x-8 sm:grid-cols-2">
          {highlights.map((item) => (
            <div key={item.title} className="border-t border-white/10 py-5">
              <dt className="font-medium">{item.title}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
