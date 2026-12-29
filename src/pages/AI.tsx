import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { Bot, Send, Sparkles } from 'lucide-react'
import CtaBand from '../components/CtaBand'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { aiCapabilities } from '../data/site'

export default function AI() {
  const [message, setMessage] = useState('What can an AI assistant do for my team?')
  const [reply, setReply] = useState('')

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setReply(
      'Simulated preview: An assistant can answer approved questions, summarize information, prepare a structured request, and hand off to a person when the answer is uncertain.',
    )
  }

  return (
    <>
      <Seo page="ai" />
      <PageHero
        eyebrow="AI SOLUTIONS"
        title="Useful AI starts with"
        accent="a clear business problem."
        description="We explore, prototype, and plan responsible AI experiences that fit your information, workflows, and human decision-making."
      />
      <section className="section">
        <Reveal className="premium-section-heading">
          <div>
            <span className="premium-eyebrow">CAPABILITIES</span>
            <h2>Focused AI capabilities for <span>real workflows.</span></h2>
          </div>
          <p>Every capability is shaped around approved information, clear boundaries, and a useful escalation path.</p>
        </Reveal>
        <div className="ai-feature-grid">
          {aiCapabilities.map((capability, index) => (
            <Reveal className="ai-feature" key={capability.title} delay={(index % 3) * 0.04}>
              <Sparkles size={18} />
              <div><h3>{capability.title}</h3><p>{capability.text}</p></div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="ai-section">
        <div className="section ai-layout">
          <Reveal>
            <span className="premium-eyebrow">SIMULATED PREVIEW</span>
            <h2>See how an assistant <span>could fit your journey.</span></h2>
            <p>Try the interface below. It demonstrates the interaction pattern only; no AI backend or external service is connected.</p>
          </Reveal>
          <Reveal className="chat-preview" delay={0.1}>
            <div className="chat-preview-header">
              <span><Bot size={18} /> Innogen AI Preview</span>
              <small>SIMULATED DEMO</small>
            </div>
            <div className="chat-preview-body">
              <div className="chat-bubble chat-bubble-user">{message}</div>
              {reply && <div className="chat-bubble chat-bubble-ai">{reply}</div>}
            </div>
            <form onSubmit={submit}>
              <label htmlFor="ai-demo-message">Try a sample request</label>
              <div>
                <input id="ai-demo-message" value={message} onChange={(event) => setMessage(event.target.value)} />
                <button type="submit" aria-label="Run simulated AI preview"><Send size={16} /></button>
              </div>
            </form>
            <p className="demo-note">Simulated response only. No data is sent to an AI service.</p>
          </Reveal>
        </div>
      </section>
      <CtaBand title="Have an AI idea? Start with the problem." />
    </>
  )
}
