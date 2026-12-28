export const site = {
  name: "Qwela Systems",
  tagline: "Ideas that connect.",
  description:
    "Qwela Systems is a Malawian communications and development consultancy combining strategic communication, research, data and digital design to help organisations communicate effectively, engage communities and measure impact.",
  founder: "Doreen Ndovi",
  registered: "Registered in Malawi, July 2024",
  contact: {
    email: "qwelasystems@gmail.com",
    emailHref: "mailto:qwelasystems@gmail.com",
    whatsapp: "+265 991 720 287",
    whatsappHref: "https://wa.me/265991720287",
    location: "Malawi",
  },
} as const

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Approach" },
  { href: "/who-we-serve", label: "Who We Serve" },
  { href: "/impact", label: "Impact" },
] as const

export type Service = {
  slug: string
  title: string
  summary: string
  description: string
  deliverables: string[]
  image: string
  imageAlt: string
}

export const services: Service[] = [
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    summary:
      "Purposeful digital presence that builds trust, reaches the right audiences and turns attention into action.",
    description:
      "We help organisations show up online with clarity and consistency. From platform strategy to content calendars and community management, we design social media programmes rooted in audience insight and measured against real objectives, not vanity metrics.",
    deliverables: [
      "Platform audits and audience analysis",
      "Content strategy and editorial calendars",
      "Campaign concept, copywriting and visual content",
      "Community management and response protocols",
      "Monthly performance reporting and recommendations",
    ],
    image: "/images/communication.png",
    imageAlt:
      "Two communications professionals reviewing social media content on a laptop and smartphone",
  },
  {
    slug: "communication-strategy",
    title: "Communication Strategy",
    summary:
      "Clear, evidence-informed strategies that align messages, channels and audiences with organisational goals.",
    description:
      "A good strategy makes every message work harder. We map your stakeholders, define what you need them to know, feel and do, and build a practical plan with key messages, channel mixes, timelines and indicators that your team can own and implement.",
    deliverables: [
      "Communication needs assessments",
      "Organisational and programme communication strategies",
      "Key message frameworks and brand voice guides",
      "Behaviour and social change communication plans",
      "Crisis and risk communication protocols",
    ],
    image: "/images/strategy.png",
    imageAlt:
      "A consultant arranging planning notes on a wall while colleagues discuss a strategy",
  },
  {
    slug: "stakeholder-community-engagement",
    title: "Stakeholder and Community Engagement",
    summary:
      "Inclusive engagement that brings communities, partners and decision-makers into meaningful dialogue.",
    description:
      "Lasting change depends on genuine participation. We design and facilitate engagement processes that respect local knowledge, include marginalised voices and build the trust needed for programmes and policies to take root.",
    deliverables: [
      "Stakeholder mapping and engagement plans",
      "Community dialogues, consultations and town halls",
      "Focus group discussions and participatory sessions",
      "Feedback and grievance mechanism design",
      "Engagement documentation and reporting",
    ],
    image: "/images/hero-community.png",
    imageAlt:
      "A facilitator speaking with community members seated on benches beneath a large tree",
  },
  {
    slug: "research-data-digital-design",
    title: "Research, Data and Digital Design",
    summary:
      "Rigorous research and well-designed data products that turn evidence into insight and insight into decisions.",
    description:
      "We gather, analyse and present evidence so it can be used. Our work spans baseline and endline studies, perception surveys and qualitative inquiry, through to dashboards, infographics and digital tools that make findings accessible to every audience.",
    deliverables: [
      "Baseline, midline and endline studies",
      "Surveys, key informant interviews and qualitative research",
      "Data analysis, visualisation and dashboards",
      "Infographics, reports and knowledge products",
      "Digital tools and web content design",
    ],
    image: "/images/field-research.png",
    imageAlt:
      "A field researcher with a tablet interviewing a woman outside her home",
  },
  {
    slug: "capacity-building",
    title: "Capacity Building",
    summary:
      "Practical training and mentorship that equips teams to communicate, engage and measure with confidence.",
    description:
      "We leave capability behind, not dependency. Our tailored training programmes and coaching help staff, partners and community structures build the skills to plan communication, engage stakeholders and use data well long after an assignment ends.",
    deliverables: [
      "Training needs assessments",
      "Communication, media and storytelling workshops",
      "Monitoring, evaluation and data literacy training",
      "Mentorship and on-the-job coaching",
      "Toolkits, guides and training materials",
    ],
    image: "/images/workshop.png",
    imageAlt:
      "Participants taking notes during a training workshop in a bright meeting room",
  },
]

export const values = [
  {
    title: "Clarity",
    description:
      "We make complex ideas simple, accessible and actionable for every audience.",
  },
  {
    title: "Evidence",
    description:
      "We ground our advice and our work in research, data and honest reflection.",
  },
  {
    title: "Inclusion",
    description:
      "We seek out and amplify the voices of those too often left out of the conversation.",
  },
  {
    title: "Integrity",
    description:
      "We work transparently and ethically, and we do what we say we will do.",
  },
  {
    title: "Partnership",
    description:
      "We work alongside our clients and communities as collaborators, not outsiders.",
  },
] as const

export const stages = [
  {
    title: "Listen",
    description:
      "We begin by hearing from you, your stakeholders and the communities you serve, before we offer any answers.",
    activities: ["Inception meetings", "Stakeholder conversations", "Document review"],
  },
  {
    title: "Understand",
    description:
      "We analyse context, audiences and evidence to define the real problem and the opportunities around it.",
    activities: ["Context and audience analysis", "Research and data review", "Problem definition"],
  },
  {
    title: "Plan",
    description:
      "We co-design a practical, costed plan with clear objectives, messages, channels and measures of success.",
    activities: ["Co-design workshops", "Strategy and workplans", "Indicators and targets"],
  },
  {
    title: "Deliver",
    description:
      "We implement with care and consistency, adapting to what we learn while keeping quality and timelines on track.",
    activities: ["Content and campaign delivery", "Engagement and facilitation", "Quality assurance"],
  },
  {
    title: "Learn",
    description:
      "We measure what changed, reflect honestly and feed lessons back into your next decision.",
    activities: ["Monitoring and evaluation", "Learning reviews", "Recommendations"],
  },
] as const

export const audiences = [
  {
    title: "Companies and SMEs",
    description:
      "Brand positioning, digital marketing and customer communication that help businesses grow and earn trust.",
  },
  {
    title: "Non-governmental organisations",
    description:
      "Programme communication, visibility, advocacy and evidence products that meet partner and donor expectations.",
  },
  {
    title: "Community organisations",
    description:
      "Practical tools and training that strengthen local voices, participation and accountability.",
  },
  {
    title: "Government agencies",
    description:
      "Public information, citizen engagement and policy communication that build understanding and confidence.",
  },
  {
    title: "Development programmes",
    description:
      "Stakeholder engagement, behaviour change communication, research and learning across the programme cycle.",
  },
  {
    title: "Schools",
    description:
      "Communication with parents and communities, digital presence and capacity building for school leadership.",
  },
  {
    title: "Social enterprises",
    description:
      "Impact storytelling, measurement and market communication that balance purpose with sustainability.",
  },
] as const

export const malawi2063 = [
  {
    title: "Mindset Change",
    description:
      "Communication and engagement that encourage positive attitudes, active citizenship and a shared national vision.",
  },
  {
    title: "Effective Governance Systems and Institutions",
    description:
      "Stakeholder engagement and public information that strengthen transparency, participation and accountability.",
  },
  {
    title: "Enhanced Public Sector Performance",
    description:
      "Evidence, data and communication capacity that help public institutions plan, deliver and report effectively.",
  },
  {
    title: "Private Sector Dynamism",
    description:
      "Marketing and digital communication that help SMEs and enterprises compete, grow and create jobs.",
  },
  {
    title: "Human Capital Development",
    description:
      "Capacity building that equips people and institutions with lasting communication, research and digital skills.",
  },
] as const

export const sdgs = [
  {
    number: 4,
    title: "Quality Education",
    description:
      "Training, mentorship and learning materials that build practical skills for professionals and institutions.",
  },
  {
    number: 5,
    title: "Gender Equality",
    description:
      "Inclusive engagement and communication that elevate the voices and participation of women and girls.",
  },
  {
    number: 8,
    title: "Decent Work and Economic Growth",
    description:
      "Supporting SMEs and social enterprises to reach markets and grow through effective communication.",
  },
  {
    number: 9,
    title: "Industry, Innovation and Infrastructure",
    description:
      "Digital design, data tools and innovation that improve how organisations reach and serve people.",
  },
  {
    number: 16,
    title: "Peace, Justice and Strong Institutions",
    description:
      "Participation, access to information and accountability between institutions and citizens.",
  },
  {
    number: 17,
    title: "Partnerships for the Goals",
    description:
      "Connecting communities, government, development partners and the private sector around shared goals.",
  },
] as const
