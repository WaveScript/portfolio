import { useEffect, useRef, useState } from 'react'

const MIN = 360
const MAX = 1200

/** Hero visual: one interface reflowing as the visitor changes its width. */
export function ViewportDemo() {
  const [width, setWidth] = useState(MIN)
  const touched = useRef(false)

  // One entrance sweep from phone to desktop width.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setWidth(MAX)
    let frame = 0
    let start = 0
    const tick = (now: number) => {
      start ||= now
      if (touched.current) return
      const t = Math.min(Math.max((now - start - 700) / 1600, 0), 1)
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
      setWidth(Math.round(MIN + (MAX - MIN) * eased))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  const layout = width < 640 ? 'phone' : width < 960 ? 'tablet' : 'desktop'
  const columns = layout === 'phone' ? 1 : layout === 'tablet' ? 2 : 3
  const percent = 44 + ((width - MIN) / (MAX - MIN)) * 56

  return (
    <figure className="min-w-0">
      <div className="h-72 rounded-2xl bg-[radial-gradient(circle,rgb(255_255_255/0.09)_1px,transparent_1px)] bg-[length:18px_18px]">
        <div className="mx-auto flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-charcoal shadow-float" style={{ width: `${percent}%` }} aria-hidden="true">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 text-[11px] text-muted">
            <span className="tabular-nums">{width}px</span>
            <span>{layout}</span>
          </div>
          <div className="flex min-h-0 flex-1">
            {layout === 'desktop' && (
              <div className="w-1/5 space-y-2 border-r border-white/10 p-3">
                {[80, 60, 70, 50].map((w, i) => <div key={i} className={`h-1.5 rounded-full ${i ? 'bg-white/10' : 'bg-violet'}`} style={{ width: `${w}%` }} />)}
              </div>
            )}
            <div className="min-w-0 flex-1 p-3">
              <div className="mb-2 h-2.5 w-2/5 rounded-full bg-paper/80" />
              <div className="mb-4 h-1.5 w-3/5 rounded-full bg-white/10" />
              <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="rounded-lg border border-white/8 bg-raised p-2">
                    <div className={`h-9 rounded-md ${i === 0 ? 'bg-violet/35' : 'bg-white/6'}`} />
                    <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/15" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4">
        <label htmlFor="viewport-width" className="text-sm text-muted">Drag to resize the screen and watch the layout adapt.</label>
        <input id="viewport-width" type="range" min={MIN} max={MAX} value={width} aria-valuetext={`${width} pixels, ${layout} layout`} className="mt-2 h-8 w-full accent-violet" onChange={(e) => { touched.current = true; setWidth(Number(e.target.value)) }} />
      </figcaption>
    </figure>
  )
}
