import { ArrowUpRight, Mail } from 'lucide-react'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { company } from '../data/site'

export default function Contact() {
  return (
    <>
      <Seo page="contact" />
      <section className="section contact-layout">
        <Reveal className="contact-details">
          <span className="eyebrow"><span className="eyebrow-line" /> START HERE</span>
          <h2>Bring us the question,<br /><span>not a perfect brief.</span></h2>
          <p>A few sentences about your goal, current situation, or constraint are enough to begin.</p>
          <a className="email-link" href={`mailto:${company.email}`}>
            <Mail size={20} /> {company.email} <ArrowUpRight size={16} />
          </a>
          <div className="contact-note">
            <strong>How this form works</strong>
            <p>Submitting prepares an email in your default email app. This website does not store or transmit form data.</p>
          </div>
        </Reveal>
      </section>
    </>
  )
}
