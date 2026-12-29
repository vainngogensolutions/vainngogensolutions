import CtaBand from '../components/CtaBand'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/site'

export default function Services() {
  return (
    <>
      <Seo page="services" />
      <PageHero
        eyebrow="CAPABILITIES"
        title="Technology expertise,"
        accent="organized around outcomes."
        description="From strategy through delivery, we help teams make practical decisions and build systems that are ready for change."
      />
      <section className="section">
        <Reveal className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> OUR CAPABILITIES</span>
            <h2>Expertise that connects <span>the whole system.</span></h2>
          </div>
          <p>Engage us for a focused challenge or a connected roadmap across architecture, engineering, and operations.</p>
        </Reveal>
        <div className="service-grid">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.12} once={false}>
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand
        eyebrow="TAILORED ENGAGEMENT"
        title="Need a different mix of expertise?"
        text="We shape engagements around your context and can connect multiple capabilities in one practical roadmap."
      />
    </>
  )
}
