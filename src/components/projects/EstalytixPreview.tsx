import { useState } from 'react'

/* Illustrative interface with made-up sample data. It is not a screenshot and calls no backend. */

type Status = 'Available' | 'Reserved' | 'Sold'
interface Plot { id: string; status: Status; holder?: string }

const initialPlots: Plot[] = Array.from({ length: 12 }, (_, i) => {
  const id = `A-${String(i + 1).padStart(2, '0')}`
  if ([1, 6].includes(i)) return { id, status: 'Sold', holder: 'Client K' }
  if ([2, 8, 9].includes(i)) return { id, status: 'Reserved', holder: 'Client M' }
  return { id, status: 'Available' }
})

const tabs = ['Overview', 'Plots', 'Payments'] as const
const styles: Record<Status, string> = {
  Available: 'border-white/20 bg-transparent hover:border-lilac',
  Reserved: 'border-violet/60 bg-violet/25',
  Sold: 'border-white/5 bg-white/10 text-muted',
}
const payments = [
  { client: 'Client M', plot: 'A-03', amount: '₦2,500,000', state: 'Part paid' },
  { client: 'Client K', plot: 'A-02', amount: '₦8,000,000', state: 'Paid' },
  { client: 'Client T', plot: 'A-09', amount: '₦1,200,000', state: 'Due' },
]

export function EstalytixPreview() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Plots')
  const [plots, setPlots] = useState(initialPlots)
  const [notice, setNotice] = useState({ blocked: false, text: 'Select a plot to reserve it. Then try reserving it again.' })
  const count = (status: Status) => plots.filter((p) => p.status === status).length

  const reserve = (plot: Plot) => {
    if (plot.status !== 'Available') {
      return setNotice({ blocked: true, text: `Blocked: ${plot.id} is already ${plot.status.toLowerCase()} for ${plot.holder}. A second reservation is not allowed.` })
    }
    setPlots(plots.map((p) => (p.id === plot.id ? { ...p, status: 'Reserved', holder: 'your client' } : p)))
    setNotice({ blocked: false, text: `${plot.id} is now reserved. Select it again to see the duplicate check.` })
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/12 bg-ink text-sm shadow-float">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
        <p className="font-medium">Sample Estate <span className="ml-2 text-xs text-muted">demo data</span></p>
        <div className="flex gap-1" role="group" aria-label="Preview screens">
          {tabs.map((name) => (
            <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)} className={`rounded-full px-3 py-2 text-xs transition-colors ${tab === name ? 'bg-white/12' : 'text-muted hover:text-paper'}`}>{name}</button>
          ))}
        </div>
      </div>

      <div className="min-h-[22rem] p-4 sm:p-5">
        <dl className="mb-5 grid grid-cols-3 gap-2 sm:gap-3">
          {(['Available', 'Reserved', 'Sold'] as Status[]).map((status) => (
            <div key={status} className="rounded-xl bg-charcoal p-3">
              <dt className="text-xs text-muted">{status}</dt>
              <dd className="mt-1 font-display text-2xl tabular-nums">{count(status)}</dd>
            </div>
          ))}
        </dl>

        {tab === 'Plots' && (
          <>
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
              {plots.map((plot) => (
                <li key={plot.id}>
                  <button type="button" onClick={() => reserve(plot)} aria-label={`Plot ${plot.id}, ${plot.status}. Try to reserve`} className={`w-full rounded-lg border px-2 py-3 text-left transition-colors ${styles[plot.status]}`}>
                    <span className="block font-medium tabular-nums">{plot.id}</span>
                    <span className="block text-[11px] opacity-75">{plot.status}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p role="status" className={`mt-4 rounded-xl border px-4 py-3 text-xs leading-relaxed ${notice.blocked ? 'border-rose/50 text-rose' : 'border-white/10 text-muted'}`}>{notice.text}</p>
          </>
        )}

        {tab === 'Overview' && (
          <figure className="rounded-xl bg-charcoal p-4">
            <figcaption className="mb-4 text-xs text-muted">Collections by month (sample)</figcaption>
            <div className="flex h-36 items-end gap-2" role="img" aria-label="Sample bar chart of monthly collections from July to December">
              {[38, 52, 46, 68, 61, 84].map((h, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <div className={`w-full rounded-t-md ${i === 5 ? 'bg-violet' : 'bg-white/15'}`} style={{ height: `${h}%` }} />
                  <span className="text-[10px] text-muted">{['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}</span>
                </div>
              ))}
            </div>
          </figure>
        )}

        {tab === 'Payments' && (
          <ul className="divide-y divide-white/10 rounded-xl bg-charcoal px-4">
            {payments.map((p) => (
              <li key={p.plot} className="flex flex-wrap items-center justify-between gap-2 py-4">
                <span>{p.client} <span className="text-muted">· {p.plot}</span></span>
                <span className="tabular-nums">{p.amount} <span className="ml-2 rounded-full border border-white/15 px-2 py-1 text-[11px] text-muted">{p.state}</span></span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
