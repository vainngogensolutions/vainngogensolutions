import {
  BrainCircuit,
  Bot,
  Cloud,
  Code2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers3,
  Laptop,
  Factory,
  Database,
  MessageSquareText,
  Network,
  ShoppingBag,
  Store,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  Workflow,
} from 'lucide-react'

export { company } from '../config/site.js'

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Services', to: '/services' },
  { label: 'AI Solutions', to: '/ai-solutions' },
  { label: 'Industries', to: '/industries' },
  { label: 'Our Work', to: '/our-work' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]

export const services = [
  {
    slug: 'cloud-platforms',
    icon: Cloud,
    eyebrow: 'Cloud & platforms',
    title: 'Modern cloud foundations',
    summary: 'Plan, modernize, and operate cloud environments designed for reliability, security, and change.',
    details: 'We help teams assess their current estate, shape a pragmatic roadmap, and implement cloud-native foundations without unnecessary complexity.',
    outcomes: ['Cloud readiness assessment', 'Architecture and migration planning', 'Platform and delivery automation'],
  },
  {
    slug: 'ai-data',
    icon: BrainCircuit,
    eyebrow: 'AI & data',
    title: 'Practical intelligent systems',
    summary: 'Turn fragmented data and repetitive workflows into useful, responsible digital capabilities.',
    details: 'We connect data, automation, and AI to real operational needs—starting with the problem, the data, and the expected outcome.',
    outcomes: ['Data architecture', 'AI opportunity discovery', 'Automation and workflow design'],
  },
  {
    slug: 'cybersecurity',
    icon: ShieldCheck,
    eyebrow: 'Security & resilience',
    title: 'Security built into delivery',
    summary: 'Strengthen controls, improve visibility, and make resilience part of everyday engineering.',
    details: 'We work across architecture, engineering, and operations to identify practical risks and embed security into the way teams build.',
    outcomes: ['Security posture review', 'Secure architecture guidance', 'Resilience planning'],
  },
  {
    slug: 'software-engineering',
    icon: Code2,
    eyebrow: 'Software engineering',
    title: 'Reliable digital products',
    summary: 'Design and build maintainable applications with clear architecture and dependable delivery.',
    details: 'Our approach focuses on understandable systems, measurable quality, and close collaboration with the people using the product.',
    outcomes: ['Application architecture', 'Web and API engineering', 'Quality and release practices'],
  },
  {
    slug: 'data-platforms',
    icon: Database,
    eyebrow: 'Data platforms',
    title: 'Connected information',
    summary: 'Create trustworthy data foundations that make insight easier to access and act on.',
    details: 'We help organizations connect sources, improve data quality, and create platforms that support reporting and intelligent applications.',
    outcomes: ['Data modeling', 'Pipeline and integration design', 'Governance and quality'],
  },
  {
    slug: 'managed-services',
    icon: Network,
    eyebrow: 'Operations',
    title: 'Support for modern systems',
    summary: 'Improve operational clarity with proactive monitoring, documentation, and continuous improvement.',
    details: 'We establish practical operating rhythms for critical systems, helping teams improve visibility and respond with confidence.',
    outcomes: ['Operational assessment', 'Monitoring and runbooks', 'Continuous improvement'],
  },
  {
    slug: 'web-applications',
    icon: Laptop,
    eyebrow: 'Web development',
    title: 'Web application development',
    summary: 'Responsive, maintainable web applications built around real customer and operational journeys.',
    details: 'We shape, design, and build accessible web experiences with clear architecture and dependable delivery.',
    outcomes: ['Product discovery', 'Responsive frontends', 'Application integration'],
  },
  {
    slug: 'custom-software',
    icon: Code2,
    eyebrow: 'Custom software',
    title: 'Custom software development',
    summary: 'Purpose-built software for unique workflows, systems, and business constraints.',
    details: 'We translate complex requirements into understandable software that can evolve with the organization.',
    outcomes: ['Workflow modeling', 'Custom applications', 'System integration'],
  },
  {
    slug: 'chatbots',
    icon: Bot,
    eyebrow: 'Conversational AI',
    title: 'AI chatbot development',
    summary: 'Focused conversational experiences that help teams answer, guide, and automate common requests.',
    details: 'We design chatbot journeys around the information and guardrails available, with clear escalation paths.',
    outcomes: ['Conversation design', 'Knowledge integration', 'Human handoff planning'],
  },
  {
    slug: 'mobile-applications',
    icon: Smartphone,
    eyebrow: 'Mobile',
    title: 'Mobile application development',
    summary: 'Accessible mobile experiences designed for clear journeys and consistent performance.',
    details: 'We plan mobile products around user needs, device constraints, and the systems they must connect to.',
    outcomes: ['Mobile product planning', 'Cross-platform interfaces', 'API integration'],
  },
  {
    slug: 'enterprise-it',
    icon: Layers3,
    eyebrow: 'Enterprise IT',
    title: 'Enterprise IT solutions',
    summary: 'Connected technology plans that bring applications, infrastructure, data, and operations into focus.',
    details: 'We help organizations understand their technology landscape and make practical choices for the next stage.',
    outcomes: ['Technology assessment', 'Solution architecture', 'Delivery roadmap'],
  },
  {
    slug: 'automation',
    icon: Workflow,
    eyebrow: 'Automation',
    title: 'Business automation',
    summary: 'Reduce repetitive effort with transparent workflows, integrations, and appropriate human review.',
    details: 'We identify repetitive steps, define clear rules, and automate only where the value and risk are understood.',
    outcomes: ['Process discovery', 'Workflow automation', 'Integration and monitoring'],
  },
  {
    slug: 'api-integration',
    icon: Network,
    eyebrow: 'Integration',
    title: 'API development & integration',
    summary: 'Connect applications and data through documented, observable, and maintainable interfaces.',
    details: 'We design APIs and integrations that clarify ownership, handle change, and support dependable operations.',
    outcomes: ['API design', 'System integration', 'Documentation and observability'],
  },
  {
    slug: 'consulting-support',
    icon: MessageSquareText,
    eyebrow: 'Consulting',
    title: 'IT consulting & technical support',
    summary: 'Focused guidance, technical reviews, and support for teams navigating complex technology decisions.',
    details: 'We provide practical recommendations and help teams establish clear ownership for the next stage of work.',
    outcomes: ['Technical discovery', 'Architecture review', 'Support planning'],
  },
]

export const aiCapabilities = [
  { title: 'AI chatbot development', text: 'Conversational interfaces with clear knowledge boundaries and human escalation.' },
  { title: 'Customer support assistants', text: 'Assistants for common questions, grounded in approved information.' },
  { title: 'AI workflow automation', text: 'Structured automation for repetitive, rules-based work with review points.' },
  { title: 'Generative AI integration', text: 'Practical generation features integrated into existing workflows and systems.' },
  { title: 'AI-powered web applications', text: 'Interfaces that make intelligent features understandable and useful.' },
  { title: 'Intelligent business automation', text: 'Orchestrated workflows that combine systems, data, and human decisions.' },
  { title: 'Custom AI solutions', text: 'Focused prototypes and production plans based on a specific business problem.' },
  { title: 'AI data analytics', text: 'Data preparation, exploration, and decision-support experiences.' },
]

export const industries = [
  { name: 'Healthcare', icon: HeartPulse, text: 'Digital workflows and data experiences designed around privacy, usability, and care contexts.' },
  { name: 'Education', icon: GraduationCap, text: 'Accessible platforms for learning, administration, communication, and information access.' },
  { name: 'Finance', icon: Landmark, text: 'Reliable applications, integrations, and controls for information-intensive services.' },
  { name: 'E-Commerce', icon: ShoppingBag, text: 'Customer journeys, catalog experiences, integrations, and operational automation.' },
  { name: 'Real Estate', icon: Store, text: 'Property platforms, inquiry workflows, data management, and digital service experiences.' },
  { name: 'Manufacturing', icon: Factory, text: 'Operational systems, data visibility, integrations, and process improvement.' },
  { name: 'Logistics', icon: Truck, text: 'Tracking, coordination, workflow, and integration solutions for moving information and goods.' },
  { name: 'Startups', icon: Sparkles, text: 'Focused product strategy, rapid prototypes, and maintainable foundations for early-stage teams.' },
  { name: 'Enterprise Businesses', icon: Layers3, text: 'Scalable architecture, integration, modernization, and cross-team delivery support.' },
]

export const projectSamples = [
  {
    title: 'Enterprise web application',
    category: 'Web platform',
    description: 'A responsive operations dashboard concept with role-based views and clear information hierarchy.',
    accent: 'Operations',
  },
  {
    title: 'AI customer support system',
    category: 'AI experience',
    description: 'A simulated assistant concept that demonstrates approved knowledge, source context, and escalation.',
    accent: 'Assistance',
  },
  {
    title: 'E-commerce application',
    category: 'Digital commerce',
    description: 'A storefront and fulfillment concept designed around search, discovery, and order status.',
    accent: 'Commerce',
  },
  {
    title: 'Business management platform',
    category: 'Enterprise software',
    description: 'A workflow platform concept for requests, approvals, reporting, and team collaboration.',
    accent: 'Workflow',
  },
]

export const developmentProcess = [
  { number: '01', title: 'Discover', text: 'Understand goals, users, constraints, and the current technology landscape.' },
  { number: '02', title: 'Strategy', text: 'Define the priority, success measures, architecture direction, and delivery plan.' },
  { number: '03', title: 'UI/UX Design', text: 'Create accessible journeys, wireframes, and interface systems for validation.' },
  { number: '04', title: 'Development', text: 'Build in increments with shared reviews, quality checks, and transparent progress.' },
  { number: '05', title: 'Quality Testing', text: 'Validate behavior, accessibility, performance, security, and edge cases.' },
  { number: '06', title: 'Deployment', text: 'Prepare release, monitoring, documentation, and a dependable launch sequence.' },
  { number: '07', title: 'Ongoing Support', text: 'Improve, monitor, and transfer knowledge for sustainable operation.' },
]

export const technologies = [
  { name: 'Cloud platforms', icon: Cloud, description: 'Architecture, migration, and platform engineering across major cloud environments.' },
  { name: 'Data & analytics', icon: Database, description: 'Data modeling, pipelines, warehousing, and analytics foundations.' },
  { name: 'AI & automation', icon: Sparkles, description: 'Responsible AI exploration, workflow automation, and intelligent assistants.' },
  { name: 'Application engineering', icon: Code2, description: 'Modern web applications, APIs, integrations, and maintainable codebases.' },
  { name: 'Security engineering', icon: ShieldCheck, description: 'Secure design, identity, controls, and resilience practices.' },
  { name: 'DevOps & delivery', icon: Workflow, description: 'Repeatable delivery, infrastructure automation, observability, and quality.' },
]

export const processSteps = [
  { number: '01', title: 'Understand', text: 'We begin with the business context, current constraints, users, and desired outcome.' },
  { number: '02', title: 'Shape', text: 'We turn findings into a focused roadmap, clear architecture, and practical delivery sequence.' },
  { number: '03', title: 'Build', text: 'We implement in small, observable increments with feedback and quality built into the work.' },
  { number: '04', title: 'Improve', text: 'We document, transfer knowledge, and establish a path for ongoing optimization.' },
]

export const values = [
  { title: 'Clarity before complexity', text: 'We explain decisions in plain language and choose the simplest reliable solution that fits.' },
  { title: 'Build with, not for', text: 'We collaborate closely with your teams so knowledge stays with the organization.' },
  { title: 'Responsible technology', text: 'Security, accessibility, maintainability, and real user needs guide every recommendation.' },
]
