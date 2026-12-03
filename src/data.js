// Full Portfolio Data & Credentials
export const site = {
  first: 'Manav',
  last: 'Singh',
  fullName: 'Manav Singh',
  title: 'Full-Stack Software Engineer & Freelancer',
  currentRole: 'Freelancer',
  roleSummary: 'Full Stack Developer & Freelancer',
  tagline: 'Building production-grade web systems and high-performance APIs.',
  location: 'Lucknow, UP, India',
  email: 'manavsingh89777@gmail.com',
  phone: '+91 93369 75413',
  phoneRaw: '+919336975413',
  resume: '/Manav_Singh_Full_Stack_Developer.pdf',
  resumeFilename: 'Manav_Singh_Full_Stack_Developer.pdf',
  github: 'https://github.com/ficusreligiosa',
  linkedin: 'https://www.linkedin.com/in/manav-singh-669085220',

  intro:
    'Full Stack Developer building scalable web applications, backend systems, REST APIs, and database-driven solutions. Experienced in developing and maintaining production applications, business automation tools, and modern web platforms.',

  about: [
    'Full Stack Developer and MCA student based in Lucknow, India. Experienced in developing and maintaining multiple web applications, internal business systems, attendance and payroll solutions, and modern client-facing websites.',
    'Previously worked as a Full Stack Developer at Surface Paints Pvt. Ltd., contributing to application development, database management, backend architecture, API integration, and production deployment.',
    'Focused on building reliable, scalable, maintainable software with clean architecture and intuitive user experiences.',
  ],

  socials: [
    { icon: 'bi-github', label: 'GitHub', url: 'https://github.com/ficusreligiosa' },
    { icon: 'bi-linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/manav-singh-669085220' },
    { icon: 'bi-envelope-at', label: 'Email', url: 'mailto:manavsingh89777@gmail.com' },
    { icon: 'bi-telephone', label: 'Phone', url: 'tel:+919336975413' },
  ],

  projects: [
    {
      id: 'biopay',
      title: 'BioPay – Biometric Attendance & Payroll System',
      subtitle: 'Employee Management & Payroll Platform',
      badge: 'Live App',
      category: 'enterprise',
      url: 'https://biopay-5zy3.onrender.com/login',
      github: 'https://github.com/ficusreligiosa/biopay',
      description:
        'An employee management and attendance platform featuring biometric attendance workflows, employee records, leave tracking, payroll calculations, and reporting.',
      tags: ['Python', 'Flask', 'MySQL', 'JavaScript', 'Chart.js'],
      isLive: true,
    },
    {
      id: 'nv-dental',
      title: 'NV Dental Clinic Website',
      subtitle: 'Client-Facing Healthcare Web Platform',
      badge: 'Live Website',
      category: 'consumer',
      url: 'https://creative-cendol-6c8018.netlify.app/',
      description:
        'A modern dental clinic website featuring doctor profiles, dental services, clinic information, testimonials, gallery, contact information, and appointment booking functionality.',
      tags: ['React', 'HTML', 'CSS', 'JavaScript', 'Responsive Web Design'],
      isLive: true,
    },
    {
      id: 'powder-coating-tool',
      title: 'Surface Paints – Powder Coating Operations',
      subtitle: 'Sample Telemetry & Dispatch Tracking',
      badge: 'Enterprise Live',
      category: 'enterprise',
      url: 'https://powder-coating-tool.vercel.app/',
      github: 'https://github.com/ficusreligiosa/powder-coating-tool',
      description:
        'Operations platform for Surface Paints to manage sample requests, completion queues, dispatch telemetry, and party order conversion across territories.',
      tags: ['React', 'Flask', 'PostgreSQL', 'Tailwind CSS', 'JWT'],
      isLive: true,
    },
    {
      id: 'ghostwire-chat',
      title: 'GhostWire Chat',
      subtitle: 'Self-Destructing Rooms',
      badge: 'Live App',
      category: 'consumer',
      url: 'https://realtime-chat-app-eight-steel.vercel.app/',
      github: 'https://github.com/ficusreligiosa/realtime-chat-app',
      description:
        'Private ephemeral room chat via WebSockets. All messages and rooms permanently self-destruct on exit.',
      tags: ['React', 'WebSockets', 'Vercel', 'Tailwind'],
      isLive: true,
    },
    {
      id: 'sample-management-system',
      title: 'Sample Management System',
      subtitle: 'Role-Based Enterprise Platform',
      badge: 'Enterprise System',
      category: 'enterprise',
      description:
        'Full-stack system supporting admin, data-entry, calculation, and salesperson roles to manage approximately 2,967 parties and 1,488 historical samples.',
      tags: ['Flask', 'React', 'PostgreSQL', 'Railway', 'Vercel'],
      previewLines: [
        { text: 'ROLES: admin | data-entry | calculation | salesperson', className: 'text-cyan' },
        { text: 'Stack: [Flask / React / PostgreSQL]', className: 'text-success' },
        { text: '~2,967 parties & 1,488 historical samples', className: 'text-muted' },
      ],
      isLive: false,
    },
    {
      id: 'ticket-management-api',
      title: 'Ticket Management API',
      subtitle: 'Containerized Issue Backend',
      badge: 'Backend / Docker',
      category: 'backend',
      description:
        'FastAPI backend with role-based JWT auth, ticket CRUD, status tracking, Docker Compose containerization, and pytest test suites.',
      tags: ['FastAPI', 'SQLAlchemy', 'SQLite', 'JWT', 'Docker', 'pytest'],
      previewLines: [
        { text: 'GET /api/v1/tickets HTTP/1.1', className: 'text-cyan' },
        { text: 'Status: 200 OK · [FastAPI / Docker Compose]', className: 'text-success' },
        { text: 'Role-based JWT auth & pytest suite', className: 'text-muted' },
      ],
      isLive: false,
    },
    {
      id: 'sewa-hetu',
      title: 'Sewa-Hetu – Local Service Finder',
      subtitle: 'Django Service Directory',
      badge: 'Django Platform',
      category: 'consumer',
      description:
        'Django platform with CMS-style admin to manage service listings, providers, and categories with area-based filtering.',
      tags: ['Django', 'HTML5', 'CSS3', 'JavaScript', 'MySQL'],
      previewLines: [
        { text: 'GET /services/?area=lucknow HTTP/1.1', className: 'text-cyan' },
        { text: 'Status: 200 OK · [Django / MySQL]', className: 'text-success' },
        { text: 'CMS admin & relational Foreign Key models', className: 'text-muted' },
      ],
      isLive: false,
    },
  ],

  experience: [
    {
      company: 'Independent Contractor',
      role: 'Freelance Software Engineer',
      period: 'Present',
      location: 'Remote / Lucknow',
      isCurrent: true,
      bullets: [
        'Building full-stack web applications, internal tools, and APIs with React, Python, and PostgreSQL.',
        'Designing database schemas, REST APIs, and responsive client-facing web platforms.',
      ],
    },
    {
      company: 'Surface Paints Pvt. Ltd.',
      role: 'Full Stack Developer',
      period: '11 January 2025 – 30 November 2026',
      location: 'Lucknow, India',
      bullets: [
        'Developed and maintained multiple web applications and internal business software.',
        'Developed BioPay, an employee management platform with biometric attendance workflows, leave tracking, payroll calculations, and reporting.',
        'Worked on attendance processing, mock-device punch simulation, and CSV/Excel imports.',
        'Developed backend systems, REST APIs, database structures, and frontend interfaces.',
        'Worked with Python, Flask, Django, FastAPI, React, PostgreSQL, MySQL, JavaScript, and related technologies.',
        'Improved application reliability, security, and performance.',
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
      period: '2022 – 2025 · 76%',
    },
  ],

  certifications: [
    {
      title: 'AWS Solutions Architecture Job Simulation',
      issuer: 'Forage',
    },
    {
      title: 'JPMorgan Chase Software Engineering Virtual Experience',
      issuer: 'Forage',
    },
    {
      title: 'MERN Stack Training',
      issuer: 'E&ICT Academy, IIT Kanpur · Jul 2024 – Aug 2024',
    },
  ],

  skills: [
    {
      category: 'Frontend Development',
      icon: 'bi-laptop',
      items: ['HTML5', 'CSS3', 'JavaScript ES6+', 'React.js', 'Tailwind CSS'],
    },
    {
      category: 'Backend Development',
      icon: 'bi-server',
      items: ['Python', 'Flask', 'Django', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs'],
    },
    {
      category: 'Databases',
      icon: 'bi-database',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Supabase'],
    },
    {
      category: 'Tools & Deployment',
      icon: 'bi-terminal',
      items: ['Git', 'GitHub', 'Docker', 'Docker Compose', 'Postman', 'Linux', 'Render', 'Netlify', 'Vercel'],
    },
    {
      category: 'Data & Automation',
      icon: 'bi-cpu',
      items: ['Pandas', 'Scikit-learn', 'Python Automation', 'Google Apps Script'],
    },
  ],
}
