import { Analytics } from '@vercel/analytics/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import About from './components/About'
import NeighborExperience from './components/NeighborExperience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PrivacyPolicy from './components/PrivacyPolicy'
import Survey from './components/Survey'
import TermsOfService from './components/TermsOfService'

export default function App() {
  const path = window.location.pathname

  if (path === '/survey') {
    return (
      <>
        <Survey />
        <Analytics />
      </>
    )
  }

  const legalPages = {
    '/privacidad': PrivacyPolicy,
    '/politica-de-privacidad': PrivacyPolicy,
    '/condiciones': TermsOfService,
  }
  const LegalContent = legalPages[path.replace(/\/+$/, '')]

  return (
    <>
      <Navbar />
      <main>
        {LegalContent ? (
          <LegalContent />
        ) : (
          <>
            <Hero />
            <Features />
            <About />
            <NeighborExperience />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <Analytics />
    </>
  )
}
