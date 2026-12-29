import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ServiceCard({ service, index }) {
  const Icon = service.icon

  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
        <span className="service-icon"><Icon size={22} /></span>
      </div>
      <span className="card-eyebrow">{service.eyebrow}</span>
      <h2>{service.title}</h2>
      <p>{service.summary}</p>
      <Link className="card-link" to="/contact" aria-label={`Discuss ${service.title}`}>
        Discuss this capability <ArrowUpRight size={16} />
      </Link>
    </article>
  )
}
