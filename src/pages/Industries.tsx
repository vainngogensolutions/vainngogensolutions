import CtaBand from '../components/CtaBand'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { industries } from '../data/site'

export default function Industries() {
  return (
    <>
      <Seo page="industries" />
      <PageHero
        eyebrow="INDUSTRIES"
        title="Technology shaped by"
        accent="your context."
        description="We adapt architecture, workflows, and delivery to the users, constraints, and priorities of each industry."
      />
      <section className="section">
        <Reveal className="premium-section-heading">
          <div>
            <span className="premium-eyebrow">SECTOR EXPERIENCE</span>
            <h2>Explore a focused <span>industry approach.</span></h2>
          </div>
          <p>These are capability areas—not claims of completed client work. We begin each engagement by understanding the specific context.</p>
        </Reveal>
        <div className="industry-grid">
          {industries.map((industry, index) => {
            const Icon = industry.icon
            return (
              <Reveal className="industry-card" key={industry.name} delay={(index % 3) * 0.05}>
                <Icon size={24} />
                <h2>{industry.name}</h2>
                <p>{industry.text}</p>
              </Reveal>
            )
          })}
        </div>
      </section>
      <CtaBand title="Working in a different industry?" text="Tell us about your users and constraints. We will help identify a practical technology starting point." />
    </>
  )
}
