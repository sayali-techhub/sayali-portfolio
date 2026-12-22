// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here.
// ─────────────────────────────────────────────────────────────
export const profile = {
  first: 'SAYALI',
  full: 'Sayali Balkrushna Dherange',
  role: '',
  tagline:
    'M.Sc. Computer Science student with strong foundational knowledge in Core Java, Spring Boot, REST APIs, Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA), and SQL. Seeking an entry-level Java Backend Developer or Software Engineer role to build reliable backend applications and contribute to scalable software systems.',
  email: 'dherangesayali2@gmail.com',
  github: 'https://github.com/sayali-techhub',
  linkedin: 'https://www.linkedin.com/in/sayali-dherange/',
  resume: 'resume.pdf',
  location: 'Pune, Maharashtra 411017, India',
}

export const about = {
  manifesto:
    'M.Sc. Computer Science student with strong foundational knowledge in Core Java, Spring Boot, REST APIs, Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA), and SQL. Seeking an entry-level Java Backend Developer or Software Engineer role to build reliable backend applications and contribute to scalable software systems.',
  stats: [
    { value: 9.45, decimals: 2, prefix: '', suffix: '', label: 'CGPA (Out of 10)' },
    { value: 2, decimals: 0, prefix: '', suffix: '', label: 'Projects' },
    { value: 16, decimals: 0, prefix: '', suffix: '', label: 'Technical Skills' },
  ],
}

export const projects = [
  {
    no: '01',
    name: 'Idempotent Payment Gateway',
    kind: 'Java · Spring Boot · PostgreSQL · REST APIs',
    desc: 'Developed a backend payment gateway using Java and Spring Boot to process reliable payment transactions. Implemented REST APIs for user account creation, debit and credit transfers, and real-time balance inquiries. Added idempotency handling to prevent duplicate payment processing during network retries and used PostgreSQL transaction management and database locking to maintain accurate balances during concurrent requests.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs'],
    link: 'https://github.com/sayali-techhub/idempotent-payment-gateway',
    visual: 'gauge' as const,
  },
  {
    no: '02',
    name: 'Impact of AI Tools on Programming Skills (Research Paper)',
    kind: 'Python · Data Analysis · Machine Learning',
    desc: "Conducted an academic research paper studying how AI coding assistants (ChatGPT, GitHub Copilot, Gemini, Claude) affect students' programming skills and learning habits. Collected, cleaned, and analyzed student survey responses to identify patterns in AI tool usage and self-reported productivity, and used Python to create visual charts and apply basic classification and clustering models to compare student usage behaviors.",
    tech: ['Python', 'Data Analysis', 'Machine Learning'],
    link: 'https://github.com/sayali-techhub/Impact-of-AI-Tools-on-Programming-Skills',
    visual: 'heatmap' as const,
  },
]

export const journey = [
  {
    year: 'Jul 2025 – May 2027',
    title: 'Master of Science (M.Sc.) in Computer Science',
    org: 'MES Abasaheb Garware College | Pune, Maharashtra',
    text: '',
  },
  {
    year: 'Jul 2022 – May 2025',
    title: 'Bachelor of Science (B.Sc.) in Computer Science',
    org: 'S.N.B.P. College of Arts, Commerce, Science and Management Studies | Pune, Maharashtra',
    text: 'CGPA: 9.45 / 10',
  },
]

export const skills = [
  'Core Java',
  'Python',
  'SQL',
  'Spring Boot (Basics)',
  'REST APIs',
  'HTML5',
  'CSS3',
  'JavaScript',
  'PostgreSQL',
  'MySQL',
  'DBMS',
  'Object-Oriented Programming (OOP)',
  'Data Structures & Algorithms (DSA)',
  'Git',
  'GitHub',
  'Visual Studio Code',
]

export const skillGroups = [
  { k: 'Languages & Backend', v: 'Core Java, Python, SQL, Spring Boot (Basics), REST APIs, HTML5, CSS3, JavaScript' },
  { k: 'Databases', v: 'PostgreSQL, MySQL, DBMS' },
  { k: 'Core Concepts', v: 'Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA)' },
  { k: 'Developer Tools', v: 'Git, GitHub, Visual Studio Code' },
]
