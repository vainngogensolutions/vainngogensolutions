import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo page="not-found" />
      <section className="not-found">
        <span>404</span>
        <h1>This page could not be found.</h1>
        <p>The link may be incorrect, or the page may have moved.</p>
        <Link className="button button-primary" to="/"><ArrowLeft size={17} /> Return home</Link>
      </section>
    </>
  )
}
