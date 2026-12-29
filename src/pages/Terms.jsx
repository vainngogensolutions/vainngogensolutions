import PageHero from '../components/PageHero'
import Seo from '../components/Seo'
import { company } from '../data/site'

export default function Terms() {
  return (
    <>
      <Seo page="terms" />
      <PageHero
        eyebrow="LEGAL"
        title="Website"
        accent="terms."
        description="General terms for using this website."
      />
      <article className="section legal-content">
        <h2>Use of this website</h2>
        <p>The content is provided for general information about VA Innogen Solutions and its technology consulting capabilities. It does not constitute legal, security, financial, or other professional advice.</p>
        <h2>Accuracy and availability</h2>
        <p>We aim to keep information useful and current, but no guarantee is made that all content will always be complete or available.</p>
        <h2>External links</h2>
        <p>External sites have their own terms and policies. Opening a link does not imply endorsement or control of that website.</p>
        <h2>Contact</h2>
        <p>Questions about these terms can be sent to <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
        <p className="legal-date">Last updated: December 2026</p>
      </article>
    </>
  )
}
