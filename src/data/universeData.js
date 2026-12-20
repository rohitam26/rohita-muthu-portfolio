// Central content configuration for Rohita Muthu's Astronomical Portfolio.
// All personal information, projects, experience, achievements, and links can be edited here.

export const IDENTITY = {
  name: 'Rohita Muthu',
  displayTitle: 'ROHITA MUTHU',
  initials: 'RM',
  portraitSrc: '/images/rohita.webp',
  portraitFallbackSrc: '/images/rohita.webp.jpeg',
  role: 'B.Tech AI & ML Undergraduate',
  location: 'Chennai, Tamil Nadu, India',
  graduationYear: '2028',
  tagline: 'Building intelligent systems and reliable software.',
  introSummary:
    'B.Tech Artificial Intelligence and Machine Learning student at Rajalakshmi Engineering College, graduating in 2028.',
  profileDescription:
    'Interested in backend engineering, machine learning, LLM engineering, retrieval-augmented generation and applied AI systems.',
}

export const STARS = [
  {
    id: 'about',
    code: '01',
    catalog: 'HD 01 • ORIGIN',
    coords: 'RA 02h 14m  DEC +18° 04′',
    label: 'About Me',
    description: 'Background, location & applied AI research interests',
    starTint: '#dce8f8',
    magnitude: '1.1',
    x: 19,
    y: 23,
  },
  {
    id: 'education',
    code: '02',
    catalog: 'HD 02 • ACADEMY',
    coords: 'RA 05h 42m  DEC +31° 19′',
    label: 'Education',
    description: 'Rajalakshmi Engineering College • B.Tech AI & ML (2028)',
    starTint: '#f2e4cc',
    magnitude: '1.4',
    x: 81,
    y: 22,
  },
  {
    id: 'skills',
    code: '03',
    catalog: 'HD 03 • DISCIPLINES',
    coords: 'RA 09h 08m  DEC -04° 52′',
    label: 'Skills',
    description: 'Programming, AI/ML, LLM systems, backend & tooling',
    starTint: '#e2ebf7',
    magnitude: '1.2',
    x: 14,
    y: 52,
  },
  {
    id: 'projects',
    code: '04',
    catalog: 'HD 04 • EPHEMERIS',
    coords: 'RA 13h 29m  DEC +08° 41′',
    label: 'Projects',
    description: 'Four planetary engineering & AI works',
    starTint: '#f6ebd8',
    magnitude: '0.9',
    x: 85,
    y: 51,
  },
  {
    id: 'experience',
    code: '05',
    catalog: 'HD 05 • TRAJECTORY',
    coords: 'RA 17h 51m  DEC -26° 15′',
    label: 'Experience',
    description: 'Machine learning internships & engineering offer',
    starTint: '#d6e4f5',
    magnitude: '1.3',
    x: 21,
    y: 78,
  },
  {
    id: 'achievements',
    code: '06',
    catalog: 'HD 06 • HONOURS',
    coords: 'RA 20h 16m  DEC -19° 37′',
    label: 'Achievements',
    description: 'Hackathon awards & IEEE CIS leadership',
    starTint: '#efe0c6',
    magnitude: '1.5',
    x: 79,
    y: 77,
  },
  {
    id: 'contact',
    code: '07',
    catalog: 'HD 07 • SIGNAL',
    coords: 'RA 23h 04m  DEC -41° 08′',
    label: 'Contact',
    description: 'Email, GitHub & LinkedIn channels',
    starTint: '#e6eef9',
    magnitude: '1.0',
    x: 50,
    y: 86,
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

export const PROJECTS = [
  {
    id: 'evidence-doc-intel',
    designation: 'BODY I',
    title: 'Evidence-Grounded Document Intelligence',
    subtitle: 'Applied LLM & Document Retrieval System',
    status: 'In Progress',
    description:
      'Developing an evidence-grounded document intelligence system intended to extract information from documents and answer questions using retrieved evidence and source citations.',
    technologies: [],
    surfaceTone: 'radial-gradient(circle at 28% 30%, #dce7f5 0%, #5e7491 45%, #0c121e 82%, #05070c 100%)',
    limbTint: 'rgba(186, 212, 244, 0.25)',
  },
  {
    id: 'stockguard',
    designation: 'BODY II',
    title: 'StockGuard',
    subtitle: 'Distributed Inventory & Reservation System',
    status: null,
    description:
      'Backend workflows for atomic inventory reservations, concurrency control, idempotent requests, Saga-style orchestration and Transactional Outbox.',
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'RabbitMQ',
      'JWT',
      'Docker',
      'Kubernetes',
      'GitHub Actions',
      'Pytest',
    ],
    surfaceTone: 'radial-gradient(circle at 26% 28%, #efe0c9 0%, #8b7355 46%, #181411 82%, #060608 100%)',
    limbTint: 'rgba(232, 208, 174, 0.22)',
  },
  {
    id: 'workloadlens',
    designation: 'BODY III',
    title: 'WorkloadLens',
    subtitle: 'Multi-Tenant Automation Workload Preview SaaS',
    status: null,
    description:
      'Contributed as Documentation, QA & Deployment Lead to a team-built SaaS platform.',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'SQLAlchemy',
      'Azure Container Apps',
      'Terraform',
    ],
    surfaceTone: 'radial-gradient(circle at 30% 26%, #d4dee9 0%, #5a6a7e 46%, #0e131b 82%, #05070a 100%)',
    limbTint: 'rgba(203, 213, 225, 0.22)',
  },
  {
    id: 'pathsaathi',
    designation: 'BODY IV',
    title: 'Pathsaathi',
    subtitle: 'Location-Based Journey Assistance Application',
    status: null,
    description:
      'Mobile application concept for GPS journey tracking, destination alerts, arrival detection and emergency-contact messaging.',
    technologies: ['Flutter', 'Dart', 'GPS', 'REST APIs'],
    surfaceTone: 'radial-gradient(circle at 28% 30%, #d8e2dc 0%, #5b6d68 46%, #0d1413 82%, #050708 100%)',
    limbTint: 'rgba(189, 214, 206, 0.22)',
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
