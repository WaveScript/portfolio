import { useEffect } from 'react'
import { Wordmark } from '../components/ui/Wordmark'

export function NotFoundPage() {
  useEffect(() => { document.title = 'Page not found | WaveScript' }, [])
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <Wordmark />
        <h1 className="mt-8 text-5xl tracking-[-0.04em] sm:text-7xl">Page not found</h1>
        <p className="mt-4 text-muted">That address does not exist on this site.</p>
        <a className="btn btn-primary mt-8" href="/">Go to the home page</a>
      </div>
    </main>
  )
}
