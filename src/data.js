// Full Portfolio Data & Credentials - Clean & Concise
export const site = {
  first: 'Manav',
  last: 'Singh',
  fullName: 'Manav Singh',
  title: 'Full-Stack Software Engineer & Freelancer',
  currentRole: 'Freelancer',
  tagline: 'Building production-grade web systems and high-performance APIs.',
  location: 'Lucknow, UP, India',
  email: 'manavsingh89777@gmail.com',
  phone: '+91 93369 75413',
  phoneRaw: '+919336975413',
  resume: '/Manav_Singh_SWE.pdf',
  github: 'https://github.com/ficusreligiosa',
  linkedin: 'https://www.linkedin.com/in/manav-singh-669085220',

  intro: 'Full-stack engineer crafting fast, resilient web applications, REST APIs, and database systems. Available for freelance work.',

  socials: [
    { icon: 'bi-github', label: 'GitHub', url: 'https://github.com/ficusreligiosa' },
    { icon: 'bi-linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/manav-singh-669085220' },
    { icon: 'bi-envelope-at', label: 'Email', url: 'mailto:manavsingh89777@gmail.com' },
    { icon: 'bi-telephone', label: 'Phone', url: 'tel:+919336975413' },
  ],

  stats: [
    { value: '4+', label: 'Live Systems' },
    { value: '100%', label: 'Cloud Uptime' },
    { value: '25%', label: 'Task Automation' },
  ],

  projects: [
    {
      id: 'city-library',
      title: 'City Library',
      subtitle: 'Online Book Reservation',
      badge: 'Live App',
      category: 'consumer',
      url: 'https://city-library-y04o.onrender.com/',
      github: 'https://github.com/ficusreligiosa/reading-hub-library',
      description: 'Check real-time book availability from home, borrow titles digitally, and manage reservations.',
      tags: ['Flask', 'Python', 'JavaScript', 'MySQL', 'REST API'],
      isLive: true,
    },
    {
      id: 'hr-central',
      title: 'HR-Central',
      subtitle: 'Enterprise HR Management',
      badge: 'Enterprise Live',
      category: 'enterprise',
      url: 'https://hr-central.onrender.com/',
      github: 'https://github.com/ficusreligiosa',
      description: 'Centralized employee records, attendance tracking, and role-based access control built for Surface Paints.',
      tags: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
      isLive: true,
    },
    {
      id: 'costing-software',
      title: 'Costing & Inventory',
      subtitle: 'Industrial Formula Engine',
      badge: 'Enterprise Live',
      category: 'enterprise',
      url: 'https://costing-surface-paints.onrender.com/',
      github: 'https://github.com/ficusreligiosa',
      description: 'Dynamic recipe costing, raw material inventory reconciliation, and vendor ledgers for Surface Paints.',
      tags: ['Python', 'Relational DB', 'React', 'REST API'],
      isLive: true,
    },
    {
      id: 'ghostwire-chat',
      title: 'GhostWire Chat',
      subtitle: 'Self-Destructing Rooms',
      badge: 'Live App',
      category: 'consumer',
      url: 'https://realtime-chat-app-eight-steel.vercel.app/',
      github: 'https://github.com/ficusreligiosa',
      description: 'Private ephemeral room chat via WebSockets. All messages and rooms permanently self-destruct on exit.',
      tags: ['React', 'WebSockets', 'Vercel', 'Tailwind'],
      isLive: true,
    },
    {
      id: 'ticket-management-api',
      title: 'Ticket Management API',
      subtitle: 'Containerized Issue Backend',
      badge: 'Backend / Docker',
      category: 'backend',
      url: 'https://github.com/ficusreligiosa',
      github: 'https://github.com/ficusreligiosa',
      description: 'FastAPI backend with role-based JWT auth, ticket CRUD, and automated pytest test suites.',
      tags: ['FastAPI', 'SQLAlchemy', 'JWT', 'Docker', 'pytest'],
      isLive: false,
    },
    {
      id: 'sewa-hetu',
      title: 'Sewa-Hetu',
      subtitle: 'Local Service Finder',
      badge: 'Django Platform',
      category: 'consumer',
      url: 'https://github.com/ficusreligiosa',
      github: 'https://github.com/ficusreligiosa',
      description: 'Local service directory with CMS admin portal and geolocation-based search filtering.',
      tags: ['Django', 'Python', 'MySQL', 'JavaScript'],
      isLive: false,
    },
  ],

  experience: [
    {
      company: 'Surface Paints Pvt Ltd',
      role: 'AI & Software Developer Intern (Past)',
      period: 'May 2026 — Aug 2026',
      location: 'Lucknow',
      type: 'Completed',
      bullets: [
        'Architected and shipped internal production platforms (HR-Central & Costing Engine).',
        'Applied ML automation and data cleaning (pandas, scikit-learn) to manufacturing datasets.',
      ],
    },
    {
      company: 'LearnTrail',
      role: 'Python Developer Intern',
      period: 'Jul 2025 — Jan 2026',
      location: 'Remote',
      type: 'Completed',
      bullets: [
        'Built 6+ backend modules and 10+ REST endpoints using Python, Flask, and Django.',
        'Automated repetitive backend tasks using Python scripts, saving 20–25% manual effort.',
      ],
    },
  ],

  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Currently Pursuing',
      period: 'Present',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'SRMCEM, Lucknow',
      period: '2022 — 2025 · 76%',
    },
  ],

  certifications: [
    {
      title: 'MERN Stack Training',
      issuer: 'IIT Kanpur (E&ICT Academy)',
      badge: 'IIT Kanpur',
    },
    {
      title: 'AWS Solutions Architecture',
      issuer: 'Forage',
      badge: 'AWS',
    },
    {
      title: 'JPMorgan Chase Software Engineering',
      issuer: 'Forage',
      badge: 'JPMorgan',
    },
  ],

  skills: [
    {
      category: 'Backend & APIs',
      icon: 'bi-server',
      items: ['Python', 'FastAPI', 'Django', 'Flask', 'REST APIs', 'Node.js', 'JWT'],
    },
    {
      category: 'Frontend & UI',
      icon: 'bi-laptop',
      items: ['React.js', 'JavaScript', 'HTML5/CSS3', 'Tailwind', 'Bootstrap 5'],
    },
    {
      category: 'Databases',
      icon: 'bi-database',
      items: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'SQLAlchemy'],
    },
    {
      category: 'DevOps & Tools',
      icon: 'bi-terminal',
      items: ['Docker', 'Git/GitHub', 'pytest', 'Linux', 'Postman'],
    },
  ],
}
