import { useEffect, useRef } from 'react'
import type { Project } from '../../data/projects'
import { Icon } from '../ui/Icon'
import { ProjectLinks } from './ProjectLinks'

export function ProjectDialog({ project, onClose, onAsk }: { project: Project; onClose: () => void; onAsk: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    ref.current?.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-labelledby="dialog-title" className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-3xl border border-white/12 bg-charcoal p-0 text-paper">
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 id="dialog-title" className="text-3xl tracking-tight">{project.name}</h3>
          <button type="button" autoFocus onClick={onClose} aria-label="Close project details" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/12"><Icon name="close" /></button>
        </div>
        <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
        {project.status && <p className="mt-4 text-sm">Status: {project.status}</p>}
        {project.features.length > 0 && (
          <>
            <h4 className="mt-6 font-medium">What it covers</h4>
            <ul className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </>
        )}
        {project.stack.length > 0 && (
          <>
            <h4 className="mt-6 font-medium">Built with</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">{project.stack.join(', ')}</p>
          </>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary" onClick={onAsk}>Ask about this project</button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </dialog>
  )
}
