import { useRef, useState } from 'react'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import Approach from './components/sections/Approach.jsx'
import Work, { ProjectDialog } from './components/sections/Work.jsx'
import Services from './components/sections/Services.jsx'
import Process from './components/sections/Process.jsx'
import Principles from './components/sections/Principles.jsx'
import Contact, { ContactDialog } from './components/sections/Contact.jsx'
import ContextCursor from './components/ui/ContextCursor.jsx'
import { useStudioMotion } from './hooks/useStudioMotion.js'

export default function App() {
  const root = useRef(null)
  const [dialog, setDialog] = useState(null)
  useStudioMotion(root)

  const openContact = () => setDialog({ type: 'contact' })
  const openProject = (project) => setDialog({ type: 'project', project })
  const closeDialog = () => setDialog(null)

  return (
    <div ref={root} id="top" className="site">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header onContact={openContact} />
      <main id="main" tabIndex={-1}>
        <Hero onContact={openContact} />
        <Approach />
        <Work onPreview={openProject} />
        <Services />
        <Process />
        <Principles />
        <Contact onContact={openContact} />
      </main>
      <Footer />
      <ContextCursor root={root} />
      {dialog?.type === 'contact' && <ContactDialog onDismiss={closeDialog} />}
      {dialog?.type === 'project' && <ProjectDialog project={dialog.project} onDismiss={closeDialog} />}
    </div>
  )
}
