import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  const isHome = import.meta.env.VITE_PREVIEW === 'true' || ['/', '/index.html'].includes(window.location.pathname)
  return isHome ? <HomePage /> : <NotFoundPage />
}
