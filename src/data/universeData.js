// Central content configuration for Rohita Muthu's Astronomical Portfolio.
// All personal information, projects, experience, achievements, and links can be edited here.

export const IDENTITY = {
  name: 'Rohita Muthu',
  displayTitle: 'ROHITA MUTHU',
  initials: 'RM',
  portraitSrc: '/images/rohita.webp',
  role: 'B.Tech AI & ML Undergraduate',
  location: 'Chennai, Tamil Nadu, India',
  graduationYear: '2028',
  tagline: 'Building intelligent systems and reliable software.',
  introSummary:
    'B.Tech Artificial Intelligence and Machine Learning student at Rajalakshmi Engineering College, graduating in 2028.',
  profileDescription:
    'Interested in backend engineering, machine learning, LLM engineering, retrieval-augmented generation and applied AI systems.',
}

export const DESTINATIONS = [
  {
    id: 'about',
    code: '01',
    catalog: 'SECTION 01 • PROFILE',
    label: 'About Me',
    description: 'Background, location & applied AI research interests',
  },
  {
    id: 'education',
    code: '02',
    catalog: 'SECTION 02 • ACADEMY',
    label: 'Education',
    description: 'Rajalakshmi Engineering College • B.Tech AI & ML (2028)',
  },
  {
    id: 'skills',
    code: '03',
    catalog: 'SECTION 03 • DISCIPLINES',
    label: 'Skills',
    description: 'Programming, AI/ML, LLM systems, backend & tooling',
  },
  {
    id: 'projects',
    code: '04',
    catalog: 'SECTION 04 • SYSTEMS',
    label: 'Projects',
    description: 'SQLite-backed engineering & machine learning systems',
  },
  {
    id: 'experience',
    code: '05',
    catalog: 'SECTION 05 • TRAJECTORY',
    label: 'Experience',
    description: 'Machine learning internships & engineering offer',
  },
  {
    id: 'achievements',
    code: '06',
    catalog: 'SECTION 06 • HONOURS',
    label: 'Achievements',
    description: 'Hackathon awards & IEEE CIS leadership',
  },
  {
    id: 'contact',
    code: '07',
    catalog: 'SECTION 07 • CHANNELS',
    label: 'Contact',
    description: 'Email, GitHub & LinkedIn channels',
  },
]

export const EDUCATION = {
  institution: 'Rajalakshmi Engineering College, Chennai',
  degree: 'B.Tech Artificial Intelligence and Machine Learning',
  expectedGraduation: '2028',
  cgpa: '7.4',
  cgpaScale: '10',
}

export const SKILL_GROUPS = [
  {
    id: 'programming',
    domain: 'Programming',
    items: ['Python', 'SQL', 'Java'],
  },
  {
    id: 'aiml',
    domain: 'AI / ML',
    items: [
      'Machine Learning',
      'text classification',
      'data preprocessing',
      'feature engineering',
      'model evaluation',
    ],
  },
  {
    id: 'llm',
    domain: 'LLM Engineering',
    items: [
      'RAG concepts',
      'document intelligence',
      'prompt design',
      'structured outputs',
    ],
  },
  {
    id: 'backend',
    domain: 'Backend',
    items: ['FastAPI', 'REST APIs', 'SQLAlchemy'],
  },
  {
    id: 'databases',
    domain: 'Databases & Messaging',
    items: ['PostgreSQL', 'SQLite', 'RabbitMQ'],
  },
  {
    id: 'tools',
    domain: 'Tools',
    items: ['Pytest', 'Playwright', 'Git', 'GitHub', 'CI/CD', 'Docker'],
  },
  {
    id: 'systems',
    domain: 'Systems',
    items: [
      'Concurrency control',
      'idempotency',
      'transactional outbox',
      'Saga pattern',
      'tenant isolation',
    ],
  },
]

export const EXPERIENCES = [
  {
    id: 'mintx',
    nodeCode: 'EPOCH 01',
    organization: 'MintX Solutions',
    role: 'Machine Learning Intern',
    period: '15 June 2026 – 14 July 2026',
    detail: 'Worked on AI-Powered Personalisation and Predictive Intelligence System.',
    status: 'Internship',
  },
  {
    id: 'approtech',
    nodeCode: 'EPOCH 02',
    organization: 'Approtech R&D Solutions',
    role: 'Machine Learning Intern',
    period: 'Project Internship',
    detail: 'Project: Automatic Fake News Detection Through Text Classification Models.',
    status: 'Internship',
  },
  {
    id: 'advantix-agi',
    nodeCode: 'EPOCH 03',
    organization: 'Advantix AGI',
    role: 'AI & Software Engineering Internship Offer',
    period: 'November 2026',
    detail:
      'Three-month offer following the REC Hackathon. Joining date to be confirmed.',
    status: 'Offer',
  },
]

export const ACHIEVEMENTS = [
  {
    id: 'advantix-hackathon',
    starCode: 'α',
    title: 'First Runner-Up, ADVANTIX Hackathon 2026',
    detail: 'Team Code Sapiens.',
    x: 22,
    y: 52,
  },
  {
    id: 'genovate',
    starCode: 'β',
    title: "Fourth Place, GENOVATE 2K'26",
    detail: 'Shortlisted among the Top 7 finalist teams.',
    x: 52,
    y: 28,
  },
  {
    id: 'ieee-cis',
    starCode: 'γ',
    title: 'Design Lead, IEEE Computational Intelligence Society',
    detail: 'Rajalakshmi Engineering College.',
    x: 80,
    y: 48,
  },
]

export const CONTACT_LINKS = [
  {
    id: 'email',
    label: 'Email',
    value: 'rohitam256@gmail.com',
    href: 'mailto:rohitam256@gmail.com',
    external: false,
    description: 'Direct correspondence',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/rohitam26',
    href: 'https://github.com/rohitam26',
    external: true,
    description: 'Source repositories and systems work',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/rohita-muthu-a67b0332a',
    href: 'https://linkedin.com/in/rohita-muthu-a67b0332a',
    external: true,
    description: 'Academic and professional profile',
  },
]
