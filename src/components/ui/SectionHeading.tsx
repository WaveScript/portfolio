import { Reveal } from './Reveal'

export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <h2 className="text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  )
}
