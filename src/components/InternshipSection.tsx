import {
  ArrowRight,
  BriefcaseBusiness,
  Building,
  GraduationCap,
  TrendingUp,
  UsersRound,
  Wrench,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

const internshipFeatures = [
  {
    title: 'B.Tech & Degree Student Internships',
    text: 'A structured opportunity for students to learn through guided, practical technology work.',
    icon: GraduationCap,
  },
  {
    title: 'Real-Time IT Project Experience',
    text: 'Explore how technology teams understand requirements, build, review, and deliver.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Knowledge Sharing & Collaboration',
    text: 'Learn alongside teammates through open conversations, feedback, and shared problem-solving.',
    icon: UsersRound,
  },
  {
    title: 'Technical Skill Development',
    text: 'Strengthen practical skills across development, tools, workflows, and modern engineering practices.',
    icon: Wrench,
  },
  {
    title: 'Professional Industry Exposure',
    text: 'Understand professional expectations, project contexts, communication, and delivery rhythms.',
    icon: Building,
  },
  {
    title: 'Career Growth Opportunities',
    text: 'Build a stronger foundation for future roles through experience, mentorship, and reflection.',
    icon: TrendingUp,
  },
]

export default function InternshipSection() {
  return (
    <section className="internship-section" aria-labelledby="internship-title">
      <div className="section internship-section-inner">
        <Reveal className="internship-heading">
          <div>
            <span className="premium-eyebrow">INTERNSHIPS & CAREER OPPORTUNITIES</span>
            <h2 id="internship-title">Learn. Innovate. <span>Collaborate. Grow.</span></h2>
          </div>
          <div className="internship-description">
            <p>At VA Innogen Solutions, we provide internship opportunities for B.Tech and Degree students to gain real-world IT experience, share knowledge, develop technical skills, and collaborate on innovative projects.</p>
            <p>Our program helps students bridge the gap between academic education and professional industry experience.</p>
          </div>
        </Reveal>

        <div className="internship-feature-grid">
          {internshipFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Reveal className="internship-feature" key={feature.title} delay={(index % 3) * 0.05}>
                <span className="internship-feature-icon"><Icon size={22} /></span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="internship-actions">
          <div>
            <span>Student opportunity</span>
            <strong>Turn classroom learning into practical experience.</strong>
          </div>
          <div>
            <Link className="button button-primary" to="/contact">
              Apply for Internship <ArrowRight size={17} />
            </Link>
            <Link className="button button-secondary" to="/careers">
              Explore Opportunities <ArrowRight size={17} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
