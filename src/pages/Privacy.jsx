import PageHero from '../components/PageHero'
import Seo from '../components/Seo'
import { company } from '../data/site'

export default function Privacy() {
  return (
    <>
      <Seo page="privacy" />
      <PageHero
        eyebrow="LEGAL"
        title="Privacy"
        accent="information."
        description="A plain-language summary of how this website handles information."
      />
      <article className="section legal-content">
        <h2>Website information</h2>
        <p>This website does not use analytics cookies or store contact form entries. The contact form prepares a message in your default email application; the website itself does not transmit or retain the submitted information.</p>
        <h2>External applications</h2>
        <p>When you select an email link or submit the contact form, your email application handles the message under its own privacy and security terms.</p>
        <h2>Questions</h2>
        <p>If you have a privacy question, contact <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
        <p className="legal-date">Last updated: December 2026</p>
      </article>
    </>
  )
}
