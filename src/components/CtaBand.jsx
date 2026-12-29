import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
 
export default function CtaBand({
  eyebrow = 'Start with a conversation',
  title = 'Ready to turn a complex challenge into a clear next step?',
  text = 'Tell us what you are working toward. We will help you identify the practical questions to answer first.',
}) {
  return (
    <section className="cta-band">
      <div>
        <span className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</span>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <Link className="button button-primary" to="/contact">
        Start a conversation <ArrowRight size={17} />
      </Link>
    </section>
  )
}
