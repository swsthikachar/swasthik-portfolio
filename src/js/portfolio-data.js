const portfolioProfile = {
  fullName: 'Swasthik Achar',
  role: 'Software Engineer',
  email: 'swasthikacharya02@gmail.com',
  location: 'Mangaluru, India',
  portraitPrimary: 'src/assets/images/swasthik_portrait.png',
  portraitFallback: 'src/assets/images/hero_developer_portrait_1796699447749.jpg',
};

const portfolioSkillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    iconClass: 'bi-code-square',
    items: [
      { name: 'Python', tone: 'primary', note: 'Primary backend language (AsyncIO, Tornado, FastAPI)' },
      { name: 'JavaScript', tone: 'primary', note: 'Interactive web applications and REST integrations' },
      { name: 'Java', tone: 'muted', note: 'Native Android SDK development & OOP systems' },
      { name: 'SQL', tone: 'primary', note: 'Relational schema design, joins, and query tuning' },
      { name: 'HTML', tone: 'muted', note: 'Semantic accessible document architecture' },
      { name: 'CSS', tone: 'muted', note: 'Responsive layouts, grid systems, and animations' },
      { name: 'C/C++', tone: 'muted', note: 'Systems fundamentals and algorithmic problem solving' },
      { name: 'PHP', tone: 'muted', note: 'Server-side web scripting and form backends' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Tech & Frameworks',
    iconClass: 'bi-diagram-3',
    highlightBorder: true,
    items: [
      { name: 'Tornado', tone: 'secondary', note: 'High-concurrency asynchronous Python web server' },
      { name: 'FastAPI', tone: 'secondary', note: 'Typed, high-throughput REST & AI service APIs' },
      { name: 'Bootstrap', tone: 'muted', note: 'Rapid responsive UI layouts and component systems' },
      { name: 'MongoDB', tone: 'primary', note: 'Document modeling and complex aggregation pipelines' },
      { name: 'Redis', tone: 'primary', note: 'In-memory caching and session state acceleration' },
      { name: 'NGINX', tone: 'muted', note: 'Reverse proxy, SSL termination, and load balancing' },
      { name: 'jQuery', tone: 'muted', note: 'DOM manipulation and legacy frontend maintenance' },
      { name: 'Mako', tone: 'muted', note: 'Fast Python server-side templating engine' },
      { name: 'pandas', tone: 'muted', note: 'Structured data transformation and analytics' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    iconClass: 'bi-tools',
    items: [
      { name: 'Git', tone: 'primary', note: 'Branching workflows, code review, and release tagging' },
      { name: 'VS Code', tone: 'primary', note: 'Primary Python & web debugging workspace' },
      { name: 'Android Studio', tone: 'muted', note: 'Gradle builds, emulators, and APK profiling' },
      { name: 'Postman', tone: 'primary', note: 'API contract validation and automated test suites' },
      { name: 'Cursor', tone: 'secondary', note: 'Accelerated refactoring and codebase navigation' },
    ],
  },
];

const portfolioProjects = [
  {
    id: 'sticky-note',
    title: 'Sticky Note (Android)',
    category: 'Android',
    year: '2022',
    summary:
      'A lightweight, efficient note-taking application for Android. Features intuitive UI, local storage management, and quick categorization capabilities.',
    architecture:
      'Built on native Android components using Java with persistent local SQLite/SharedPreferences storage, instant search filtering, and zero-latency card editing.',
    highlights: [
      'Fast color-coded note categorization and instant keyword lookup',
      'Offline-first local persistence with minimal memory footprint',
      'Clean Material layout designed for one-handed mobile capture',
    ],
    stack: ['Java', 'Android SDK'],
    image: 'src/assets/images/project_sticky_note_1796699445209.jpg',
    imageAlt:
      'Minimalist dark-mode Android smartphone displaying a note-taking application interface.',
    iconClass: 'bi-file-earmark-text',
    repoUrl: 'https://github.com/swasthikachar',
  },
  {
    id: 'construction-workers',
    title: 'Construction Workers System',
    category: 'Web & Backend',
    year: '2022',
    summary:
      'A comprehensive web application designed to manage labor logistics, track attendance, and handle payroll calculations for construction sites.',
    architecture:
      'Python-powered backend paired with a relational SQL schema for worker rosters, daily shift attendance logs, wage multipliers, and automated payroll summaries.',
    highlights: [
      'Daily site attendance tracking with overtime and shift differentials',
      'Automated wage & deduction ledger calculation per project site',
      'Role-scoped site supervisor views for real-time workforce visibility',
    ],
    stack: ['Python', 'JavaScript', 'SQL'],
    image: 'src/assets/images/project_construction_system_1796699447070.jpg',
    imageAlt:
      'Desktop monitor displaying a dark-mode workforce logistics and payroll analytics dashboard.',
    iconClass: 'bi-cone-striped',
    repoUrl: 'https://github.com/swasthikachar',
  },
  {
    id: 'traffic-rule',
    title: 'Traffic Rule Activity (Android)',
    category: 'Android',
    year: '2021',
    summary:
      'An educational and tracking application aimed at promoting road safety awareness and monitoring basic traffic rule adherence.',
    architecture:
      'Native Java Android application backed by a structured SQLite repository storing regional traffic signage, violation categories, and interactive compliance quizzes.',
    highlights: [
      'Interactive scenario modules covering essential road signs and signals',
      'Local SQLite persistence for user quiz progress and rule lookup',
      'Structured safety checklists designed for quick mobile reference',
    ],
    stack: ['Java', 'SQLite'],
    image: 'src/assets/images/project_traffic_rule_1796699447303.jpg',
    imageAlt:
      'Dark-mode technical visualization of urban road intersections and traffic signal pathways.',
    iconClass: 'bi-stoplights',
    repoUrl: 'https://github.com/swasthikachar',
  },
  {
    id: 'karmik-connect',
    title: 'Karmik Connect',
    category: 'Web & Backend',
    year: '2022',
    summary:
      'A networking platform designed to bridge the gap between skilled blue-collar workers and potential local employers needing immediate assistance.',
    architecture:
      'Full-stack web platform exposing structured REST backend APIs for skill-based worker discovery, availability matching, and direct employer-worker outreach.',
    highlights: [
      'Trade and location-aware matching between artisans and local employers',
      'Clean profile indexing with verified skill categories and availability',
      'Scalable REST backend endpoints built for low-bandwidth mobile browsers',
    ],
    stack: ['Web Stack', 'Backend APIs'],
    image: 'src/assets/images/project_karmik_connect_1796699448915.jpg',
    imageAlt:
      'Dark-mode network topology visualization showing interconnected glowing nodes.',
    iconClass: 'bi-diagram-3',
    repoUrl: 'https://github.com/swasthikachar',
  },
];

window.PORTFOLIO_DATA = {
  PROFILE: portfolioProfile,
  PROJECTS: portfolioProjects,
  SKILL_CATEGORIES: portfolioSkillCategories,
};
