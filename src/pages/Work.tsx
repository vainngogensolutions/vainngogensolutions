import CtaBand from '../components/CtaBand'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { projectSamples } from '../data/site'

export default function Work() {
  return (
    <>
      <Seo page="work" />
      <PageHero
        eyebrow="OUR WORK"
        title="Illustrative concepts,"
        accent="built around real challenges."
        description="These sample demonstrations show the kinds of experiences we can help plan and build. They are concepts—not claims of completed client projects."
      />
      <section className="section">
        <Reveal className="premium-section-heading">
          <div>
            <span className="premium-eyebrow">PROJECT CONCEPTS</span>
            <h2>Digital experiences with <span>purpose.</span></h2>
          </div>
          <p>Each concept illustrates a common challenge and a clear direction for a future engagement.</p>
        </Reveal>
        <div className="work-grid">
          {projectSamples.map((project, index) => (
            <Reveal className="work-card" key={project.title} delay={index * 0.05}>
              <div className="work-card-preview">
                <span>{project.accent}</span>
                <div className="work-preview-window">
                  <i /><i /><i />
                  <div />
                </div>
              </div>
              <span className="work-category">{project.category} · SAMPLE CONCEPT</span>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Have a project in mind?" text="Share the challenge, desired outcome, and constraints. We will help define a practical first step." />
    </>
  )
}
