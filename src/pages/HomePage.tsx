import { useState } from 'react'
import { About } from '../components/sections/About'
import { Contact, emptyMessage } from '../components/sections/Contact'
import { Experience } from '../components/sections/Experience'
import { Hero } from '../components/sections/Hero'
import { Projects } from '../components/sections/Projects'
import { Services } from '../components/sections/Services'
import { Skills } from '../components/sections/Skills'
import { SiteLayout } from '../layouts/SiteLayout'

export function HomePage() {
  const [message, setMessage] = useState(emptyMessage)

  const askAbout = (projectName: string) => {
    setMessage((m) => ({ ...m, subject: `Question about ${projectName}` }))
    // Wait for the dialog to close before moving focus to the form.
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView()
      document.getElementById('contact-name')?.focus({ preventScroll: true })
    })
  }

  return (
    <SiteLayout>
      <Hero />
      <About />
      <Skills />
      <Projects onAsk={askAbout} />
      <Services />
      <Experience />
      <Contact values={message} onChange={setMessage} />
    </SiteLayout>
  )
}
