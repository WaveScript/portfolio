import { skillGroups } from '../../data/content'
import { Icon, type IconName } from '../ui/Icon'
import { SectionHeading } from '../ui/SectionHeading'

const icons: IconName[] = ['code', 'layers', 'tool']

export function Skills() {
  return (
    <section id="skills" tabIndex={-1} aria-label="Technical skills" className="section bg-charcoal outline-none">
      <div className="shell">
        <SectionHeading title="Technical skills" />
        {skillGroups.map((group, i) => (
          <div key={group.name} className="grid gap-5 border-t border-white/10 py-8 md:grid-cols-[18rem_1fr]">
            <div>
              <h3 className="flex items-center gap-3 text-xl"><Icon name={icons[i]} className="size-5 text-lilac" />{group.name}</h3>
              <p className="mt-2 text-sm text-muted">{group.note}</p>
            </div>
            <ul className="flex flex-wrap content-start gap-2.5">
              {group.skills.map((skill) => (
                <li key={skill} className="rounded-full border border-white/12 bg-ink px-4 py-2.5 text-sm transition-colors hover:border-violet">{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
