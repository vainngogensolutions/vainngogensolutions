import { CheckCircle2 } from 'lucide-react'
import CtaBand from '../components/CtaBand'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { technologies } from '../data/site'

export default function Technology() {
  return (
    <>
      <Seo page="technology" />
      <PageHero
        eyebrow="TECHNOLOGY"
        title="The right tool,"
        accent="chosen for the right reason."
        description="We stay focused on architecture, outcomes, and maintainability—not product hype or unnecessary lock-in."
      />
      <section className="section">
        <Reveal className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> OUR ECOSYSTEM</span>
            <h2>Connected capabilities,<br /><span>not isolated tools.</span></h2>
          </div>
          <p>Technology choices work best when architecture, delivery, operations, and user needs are considered together.</p>
        </Reveal>
        <div className="technology-grid">
          {technologies.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal className="technology-card" key={item.name} delay={(index % 3) * 0.06}>
                <Icon size={25} /><h2>{item.name}</h2><p>{item.description}</p>
              </Reveal>
            )
          })}
        </div>
      </section>
      <section className="section principles-section">
        <Reveal>
          <span className="eyebrow"><span className="eyebrow-line" /> DECISION PRINCIPLES</span>
          <h2>Architecture that stays <span>understandable.</span></h2>
        </Reveal>
        <Reveal className="principles-list">
          {[
            'Choose for the context, not the trend.',
            'Prefer simple, observable, and maintainable designs.',
            'Build security, quality, and accessibility into the work.',
            'Document decisions and leave teams with usable knowledge.',
          ].map((item) => <div key={item}><CheckCircle2 size={19} /><span>{item}</span></div>)}
        </Reveal>
      </section>
      <CtaBand title="Want to discuss your technology landscape?" />
    </>
  )
}
