import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Send,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import CtaBand from '../components/CtaBand'
import InternshipSection from '../components/InternshipSection'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import ServiceCard from '../components/ServiceCard'
import {
  aiCapabilities,
  developmentProcess,
  industries,
  projectSamples,
  services,
  technologies,
} from '../data/site'

export default function Home() {
  const [demoMessage, setDemoMessage] = useState('Help me summarize a customer request')
  const [demoReply, setDemoReply] = useState('')

  const handleDemoSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setDemoReply(
      'Simulated preview: I would extract the request, identify the requested outcome, suggest the next action, and route it to the right team when confidence is low.',
    )
  }

  return (
    <>
      <Seo page="home" />

      <section className="premium-hero">
        <div className="premium-hero-grid" aria-hidden="true" />
        <div className="premium-hero-glow glow-one" aria-hidden="true" />
        <div className="premium-hero-glow glow-two" aria-hidden="true" />
        <Reveal className="premium-hero-copy" animateOnMount>
          <span className="premium-eyebrow"><Sparkles size={15} /> INNOVATING TECHNOLOGY. EMPOWERING BUSINESSES.</span>
          <h1>Building intelligent digital solutions for <span>tomorrow’s businesses.</span></h1>
          <p>From innovative web applications to AI-powered business solutions, VA Innogen Solutions helps organizations transform, automate, and accelerate their digital future.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/services">Explore our services <ArrowRight size={17} /></Link>
            <Link className="button button-secondary" to="/contact">Let’s build together <ArrowDownRight size={17} /></Link>
          </div>
        </Reveal>
        <Reveal className="ai-orbit" delay={0.12} animateOnMount>
          <div className="orbit-glow" />
          <div className="orbit-ring orbit-ring-one" />
          <div className="orbit-ring orbit-ring-two" />
          <div className="orbit-ring orbit-ring-three" />
          <div className="orbit-core"><Cpu size={42} /></div>
          <div className="orbit-chip chip-one"><Bot size={16} /> AI assistants</div>
          <div className="orbit-chip chip-two"><Zap size={16} /> Smart automation</div>
          <div className="orbit-chip chip-three"><ShieldCheck size={16} /> Secure systems</div>
          <div className="orbit-chip chip-four"><Sparkles size={16} /> Intelligent products</div>
        </Reveal>
      </section>

      <section className="capability-marquee" aria-label="Core technology capabilities">
        <div>
          <span>Web applications</span><span>Custom software</span><span>Artificial intelligence</span>
          <span>Cloud solutions</span><span>Business automation</span><span>Enterprise IT</span>
        </div>
      </section>

      <section className="section premium-section">
        <Reveal className="premium-section-heading">
          <div>
            <span className="premium-eyebrow">OUR SERVICES</span>
            <h2>Technology solutions that <span>power your growth.</span></h2>
          </div>
          <p>Comprehensive IT services designed to help businesses innovate, scale, and succeed.</p>
        </Reveal>
        <div className="premium-service-grid">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.12} once={false}>
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section premium-about">
        <Reveal className="premium-about-copy">
          <span className="premium-eyebrow">ABOUT VA INNOGEN</span>
          <h2>Your technology partner for <span>digital innovation.</span></h2>
          <p>At VA Innogen Solutions, we believe technology should simplify challenges, unlock opportunities, and accelerate business growth.</p>
          <p>We combine modern engineering practices, creative thinking, and intelligent technologies to build scalable digital solutions for businesses of all sizes.</p>
          <Link className="text-link" to="/about-us">Discover our company <ArrowRight size={16} /></Link>
        </Reveal>
        <Reveal className="about-visual" delay={0.1}>
          <div className="about-visual-grid" />
          <div className="about-node node-top"><Sparkles size={18} /> Innovation</div>
          <div className="about-node node-left"><Cpu size={18} /> Engineering</div>
          <div className="about-node node-right"><ShieldCheck size={18} /> Reliability</div>
          <div className="about-core"><Bot size={42} /></div>
        </Reveal>
      </section>

      <section className="ai-section">
        <div className="section ai-section-inner">
          <Reveal className="premium-section-heading ai-heading">
            <div>
              <span className="premium-eyebrow">AI SOLUTIONS</span>
              <h2>Empowering businesses through <span>artificial intelligence.</span></h2>
            </div>
            <p>Explore focused AI capabilities for support, automation, generation, and data-driven decisions.</p>
          </Reveal>
          <div className="ai-layout">
            <Reveal className="ai-feature-grid">
              {aiCapabilities.map((capability) => (
                <div className="ai-feature" key={capability.title}>
                  <CheckCircle2 size={18} />
                  <div><h3>{capability.title}</h3><p>{capability.text}</p></div>
                </div>
              ))}
            </Reveal>
            <Reveal className="chat-preview" delay={0.12}>
              <div className="chat-preview-header">
                <span><Bot size={18} /> Innogen AI Preview</span>
                <small>SIMULATED DEMO</small>
              </div>
              <div className="chat-preview-body">
                <div className="chat-bubble chat-bubble-user">{demoMessage}</div>
                {demoReply && <div className="chat-bubble chat-bubble-ai">{demoReply}</div>}
              </div>
              <form onSubmit={handleDemoSubmit}>
                <label htmlFor="demo-message">Try a sample request</label>
                <div>
                  <input
                    id="demo-message"
                    value={demoMessage}
                    onChange={(event) => setDemoMessage(event.target.value)}
                  />
                  <button type="submit" aria-label="Run simulated AI preview"><Send size={16} /></button>
                </div>
              </form>
              <p className="demo-note">This is a simulated interface preview. No AI backend is connected.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section why-section">
        <Reveal className="premium-section-heading">
          <div>
            <span className="premium-eyebrow">WHY CHOOSE US</span>
            <h2>Why businesses choose <span>VA Innogen Solutions.</span></h2>
          </div>
          <p>Clear thinking, collaborative delivery, and technology choices that stay connected to the business.</p>
        </Reveal>
        <div className="why-grid">
          {[
            ['Business-focused development', 'We start with the practical problem and expected outcome.'],
            ['Custom technology solutions', 'We shape architecture and delivery around your context.'],
            ['Scalable architecture', 'We plan for change, maintainability, and understandable growth.'],
            ['Modern development practices', 'We favor review, quality, automation, and observable delivery.'],
            ['Flexible collaboration', 'We adapt the engagement to your team and decision-making style.'],
            ['Continuous technical support', 'We document decisions and help teams sustain the work.'],
          ].map(([title, text], index) => (
            <Reveal className="why-card" key={title} delay={index * 0.04}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <CheckCircle2 size={20} />
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <InternshipSection />

      <section className="industries-section">
        <div className="section">
          <Reveal className="premium-section-heading">
            <div>
              <span className="premium-eyebrow">INDUSTRIES</span>
              <h2>Empowering innovation across <span>industries.</span></h2>
            </div>
            <p>Technology patterns change by context. We adapt our approach to each organization’s users, constraints, and goals.</p>
          </Reveal>
          <div className="industry-grid">
            {industries.map((industry, index) => {
              const Icon = industry.icon
              return (
                <Reveal className="industry-card" key={industry.name} delay={(index % 3) * 0.05}>
                  <Icon size={23} />
                  <h3>{industry.name}</h3>
                  <p>{industry.text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <Reveal className="premium-section-heading">
          <div>
            <span className="premium-eyebrow">OUR PROCESS</span>
            <h2>How we bring your <span>ideas to life.</span></h2>
          </div>
          <p>A clear, collaborative path from first conversation through launch and ongoing improvement.</p>
        </Reveal>
        <div className="process-timeline">
          {developmentProcess.map((step, index) => (
            <Reveal className="process-timeline-step" key={step.number} delay={index * 0.04}>
              <span>{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="technology-section">
        <div className="section">
          <Reveal className="premium-section-heading">
            <div>
              <span className="premium-eyebrow">TECHNOLOGY STACK</span>
              <h2>Built with <span>modern technologies.</span></h2>
            </div>
            <p>Technology choices follow the problem, maintainability, team capability, and the desired outcome.</p>
          </Reveal>
          <div className="technology-grid">
            {technologies.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal className="technology-card" key={item.name} delay={(index % 3) * 0.05}>
                  <Icon size={23} />
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section work-section">
        <Reveal className="premium-section-heading">
          <div>
            <span className="premium-eyebrow">PROJECT SHOWCASE</span>
            <h2>Transforming ideas into <span>digital experiences.</span></h2>
          </div>
          <p>Illustrative project concepts showing the kinds of experiences VA Innogen Solutions can help design and build.</p>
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
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="READY TO TRANSFORM YOUR BUSINESS?"
        title="Let’s collaborate to build smarter digital solutions."
        text="Start with a conversation about your goals, constraints, and the practical next step."
      />
    </>
  )
}
