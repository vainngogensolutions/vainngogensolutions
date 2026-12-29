import { CheckCircle2 } from 'lucide-react'
import CtaBand from '../components/CtaBand'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { processSteps, values } from '../data/site'

export default function About() {
  return (
    <>
      <Seo page="about" />
      <PageHero
        eyebrow="ABOUT INNOGEN"
        title="Technology should create"
        accent="clarity, not complexity."
        description="VA Innogen Solutions brings together consulting, architecture, engineering, and delivery to help organizations move with confidence."
      />
      <section className="section about-intro">
        <Reveal>
          <span className="eyebrow"><span className="eyebrow-line" /> OUR POINT OF VIEW</span>
          <h2>Good technology starts with a <span>good conversation.</span></h2>
        </Reveal>
        <Reveal>
          <p>We believe the best work happens when business context, user needs, engineering realities, and long-term maintainability are considered together.</p>
          <p>That means fewer assumptions, clearer tradeoffs, and a delivery approach that makes progress visible.</p>
        </Reveal>
      </section>
      <section className="section value-grid">
        {values.map((value, index) => (
          <Reveal className="value-card" key={value.title} delay={index * 0.07}>
            <CheckCircle2 size={22} />
            <h2>{value.title}</h2>
            <p>{value.text}</p>
          </Reveal>
        ))}
      </section>
      <section className="section process-section">
        <Reveal className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> OUR APPROACH</span>
            <h2>A practical path from <span>question to outcome.</span></h2>
          </div>
          <p>We adapt the detail to each engagement, while keeping the path understandable and collaborative.</p>
        </Reveal>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <Reveal className="process-card" key={step.number} delay={index * 0.07}>
              <span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Let’s make the next step clear." />
    </>
  )
}
