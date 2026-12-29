import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { company } from '../data/site'

export default function Careers() {
  return (
    <>
      <Seo page="careers" />
      <PageHero
        eyebrow="CAREERS"
        title="Build thoughtful technology"
        accent="with curious people."
        description="We value clear communication, responsible engineering, continuous learning, and collaborative delivery."
      />
      <section className="section careers-layout">
        <Reveal>
          <span className="premium-eyebrow">CURRENT OPENINGS</span>
          <h2>No current openings <span>are listed.</span></h2>
          <p>There are no verified vacancies to publish right now. If you are interested in future opportunities, you can introduce yourself and share your area of expertise.</p>
          <Link className="button button-primary" to="/contact">Introduce yourself <ArrowRight size={17} /></Link>
          <p className="careers-contact">For careers and internship inquiries, email <a className="email-link" href={`mailto:${company.hrEmail}`}>{company.hrEmail}</a>.</p>
        </Reveal>
        <Reveal className="careers-values" delay={0.1}>
          {[
            ['Clarity', 'Explain decisions, ask useful questions, and make tradeoffs visible.'],
            ['Craft', 'Care about maintainability, accessibility, quality, and the user experience.'],
            ['Collaboration', 'Work openly with teammates and help knowledge stay with the organization.'],
            ['Learning', 'Stay curious, adapt thoughtfully, and share what you discover.'],
          ].map(([title, text]) => (
            <div key={title}><strong>{title}</strong><p>{text}</p></div>
          ))}
        </Reveal>
      </section>
    </>
  )
}
