import { useState } from 'react'

/* Illustrative booking screen with sample data. Not a screenshot; calls no backend. */

const actions = {
  Booked: 'Seat held for this sample trip.',
  Rescheduled: 'Trip moved to the next day. A notification would be sent.',
  Cancelled: 'Booking cancelled. A refund request would be opened.',
} as const
type State = keyof typeof actions

export function SwiiftPreview() {
  const [state, setState] = useState<State>('Booked')
  return (
    <div className="mx-auto w-full max-w-sm rounded-[1.75rem] border border-white/12 bg-ink p-5 text-sm shadow-float">
      <div className="flex items-center justify-between">
        <p className="font-medium">My ticket</p>
        <span className="text-xs text-muted">demo data</span>
      </div>
      <div className="mt-4 rounded-2xl bg-charcoal p-4">
        <div className="flex items-center justify-between font-display text-xl">
          <span>Lagos</span>
          <span aria-hidden="true" className="mx-3 h-px flex-1 border-t border-dashed border-white/25" />
          <span>Ibadan</span>
        </div>
        <div className="mt-4 flex justify-between text-xs text-muted">
          <span>{state === 'Rescheduled' ? 'Saturday' : 'Friday'}, 08:00</span>
          <span>Seat 14</span>
        </div>
        <p className={`mt-4 inline-block rounded-full px-3 py-1 text-xs ${state === 'Cancelled' ? 'bg-rose/15 text-rose' : 'bg-violet/20 text-lilac'}`}>{state}</p>
      </div>
      <p role="status" className="mt-4 min-h-10 text-xs leading-relaxed text-muted">{actions[state]}</p>
      <div className="mt-2 flex gap-2">
        {state === 'Cancelled' ? (
          <button type="button" className="btn btn-ghost w-full" onClick={() => setState('Booked')}>Book again</button>
        ) : (
          <>
            <button type="button" className="btn btn-ghost flex-1" onClick={() => setState('Rescheduled')}>Reschedule</button>
            <button type="button" className="btn btn-ghost flex-1" onClick={() => setState('Cancelled')}>Cancel trip</button>
          </>
        )}
      </div>
    </div>
  )
}
