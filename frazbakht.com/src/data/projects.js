// ─────────────────────────────────────────────────────────────
//  PROJECTS
//  Replace the placeholder screenshots (placehold.co) with real
//  screenshots dropped in /public/projects, and update live/repo URLs.
// ─────────────────────────────────────────────────────────────

// Helper: on-brand labeled placeholder image. Swap for real screenshots.
const shot = (text, w = 1280, h = 800) =>
  `https://placehold.co/${w}x${h}/0b0b16/a78bfa?font=raleway&text=${encodeURIComponent(text)}`

export const categories = ['All', 'Full-Stack', 'Frontend', 'SaaS', 'Realtime']

export const projects = [
  {
    id: 'nexa-commerce',
    title: 'Nexa Commerce',
    tagline: 'Headless e-commerce platform with Stripe checkout',
    category: 'Full-Stack',
    tags: ['Full-Stack', 'SaaS'],
    year: '2024',
    role: 'Lead Full-Stack Developer',
    featured: true,
    accent: 'from-violet-500 via-fuchsia-500 to-cyan-400',
    tech: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Tailwind'],
    summary: 'A modern storefront + admin dashboard handling thousands of orders a month.',
    problem:
      'A growing retail brand was stuck on a slow, rigid template store that couldn’t handle promotions, had a clunky checkout, and gave the team no real insight into sales.',
    solution:
      'I designed and built a custom headless MERN storefront with a blazing React front-end, a secure Express API, MongoDB product/order models, and a full admin dashboard. Stripe powered a one-page checkout, and Redis cached the catalog for instant browsing.',
    result:
      'Checkout completion jumped and the store now runs promotions, tracks inventory in real time, and gives the owner a live revenue dashboard.',
    highlights: [
      'One-page Stripe checkout with saved cards & webhooks',
      'Role-based admin dashboard with sales analytics',
      'Faceted search & filtering over 10k+ SKUs',
      'Redis caching + image CDN for sub-second loads',
    ],
    metrics: [
      { label: 'Checkout conversion', value: '+38%' },
      { label: 'Page load', value: '0.9s' },
      { label: 'Monthly orders', value: '4k+' },
    ],
    screenshots: [
      { src: shot('Nexa Commerce — Storefront'), caption: 'Storefront with faceted search' },
      { src: shot('Nexa Commerce — Checkout'), caption: 'One-page Stripe checkout' },
      { src: shot('Nexa Commerce — Admin Analytics'), caption: 'Admin sales analytics dashboard' },
    ],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your_username/nexa-commerce',
    embeddable: true,
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    tagline: 'Realtime team collaboration & project management',
    category: 'Realtime',
    tags: ['Full-Stack', 'Realtime', 'SaaS'],
    year: '2023',
    role: 'Full-Stack Developer',
    featured: true,
    accent: 'from-cyan-400 via-sky-500 to-violet-500',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Redux'],
    summary: 'Trello-style boards with live multi-user collaboration and presence.',
    problem:
      'A distributed agency juggled work across spreadsheets and chat, with no single source of truth and constant “who’s doing what?” confusion.',
    solution:
      'I built a realtime Kanban app on the MERN stack with Socket.IO powering live card moves, presence avatars, comments and notifications — all synced instantly across clients with optimistic UI.',
    result:
      'Teams now plan sprints in one place with drag-and-drop boards that update live for everyone, cutting status meetings dramatically.',
    highlights: [
      'Live drag-and-drop boards synced via Socket.IO',
      'Presence avatars, typing indicators & activity feed',
      'Optimistic UI with conflict resolution',
      'Granular workspace roles & permissions',
    ],
    metrics: [
      { label: 'Realtime latency', value: '<80ms' },
      { label: 'Active teams', value: '120+' },
      { label: 'Uptime', value: '99.9%' },
    ],
    screenshots: [
      { src: shot('TaskFlow — Kanban Board'), caption: 'Live Kanban board' },
      { src: shot('TaskFlow — Activity & Presence'), caption: 'Presence & activity feed' },
      { src: shot('TaskFlow — Dashboard'), caption: 'Workspace dashboard' },
    ],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your_username/taskflow',
    embeddable: true,
  },
  {
    id: 'meditrack',
    title: 'MediTrack',
    tagline: 'Telemedicine & appointment booking platform',
    category: 'Full-Stack',
    tags: ['Full-Stack', 'SaaS'],
    year: '2023',
    role: 'Full-Stack Developer',
    featured: false,
    accent: 'from-emerald-400 via-teal-400 to-cyan-400',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'WebRTC', 'Twilio'],
    summary: 'HIPAA-minded booking, video consults and patient records in one app.',
    problem:
      'A clinic group needed to offer online consultations but had no digital booking, paper records, and no way to run secure video visits.',
    solution:
      'I delivered a patient + doctor portal with calendar-based booking, secure messaging, video consults via WebRTC, and an encrypted records module, plus SMS reminders through Twilio.',
    result:
      'Patients book and attend visits online, no-shows dropped thanks to reminders, and clinicians manage their day from a single dashboard.',
    highlights: [
      'Calendar booking with conflict-free scheduling',
      'WebRTC video consults with in-call chat',
      'Encrypted patient records & prescriptions',
      'Automated SMS/email reminders',
    ],
    metrics: [
      { label: 'No-show rate', value: '-45%' },
      { label: 'Visits / month', value: '2.5k' },
      { label: 'Avg. rating', value: '4.9★' },
    ],
    screenshots: [
      { src: shot('MediTrack — Booking'), caption: 'Appointment booking' },
      { src: shot('MediTrack — Video Consult'), caption: 'Secure video consult' },
      { src: shot('MediTrack — Doctor Dashboard'), caption: 'Clinician dashboard' },
    ],
    liveUrl: '',
    repoUrl: 'https://github.com/your_username/meditrack',
    embeddable: false,
  },
  {
    id: 'finpulse',
    title: 'FinPulse',
    tagline: 'Personal finance dashboard with smart insights',
    category: 'Frontend',
    tags: ['Frontend', 'SaaS'],
    year: '2022',
    role: 'Frontend Engineer',
    featured: false,
    accent: 'from-fuchsia-500 via-violet-500 to-indigo-500',
    tech: ['React', 'TypeScript', 'Recharts', 'Tailwind', 'Node.js'],
    summary: 'Beautiful, data-dense dashboard turning transactions into insight.',
    problem:
      'Users were drowning in raw bank transactions with no clear picture of spending, budgets, or where money was leaking.',
    solution:
      'I built a responsive analytics dashboard with interactive charts, category budgets, recurring-payment detection and goal tracking, backed by a lightweight Node aggregation API.',
    result:
      'Users get an at-a-glance view of cash flow, budgets that actually update live, and insights that flag overspending before it happens.',
    highlights: [
      'Interactive cash-flow & category charts',
      'Live budgets with overspend alerts',
      'Recurring-payment & subscription detection',
      'Fully responsive, dark-mode-first UI',
    ],
    metrics: [
      { label: 'Lighthouse', value: '98' },
      { label: 'Bundle size', value: '-40%' },
      { label: 'Daily users', value: '8k' },
    ],
    screenshots: [
      { src: shot('FinPulse — Overview'), caption: 'Cash-flow overview' },
      { src: shot('FinPulse — Budgets'), caption: 'Budgets & goals' },
      { src: shot('FinPulse — Insights'), caption: 'Spending insights' },
    ],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your_username/finpulse',
    embeddable: true,
  },
  {
    id: 'estatehub',
    title: 'EstateHub',
    tagline: 'Real-estate marketplace with map search',
    category: 'Full-Stack',
    tags: ['Full-Stack'],
    year: '2022',
    role: 'Full-Stack Developer',
    featured: false,
    accent: 'from-amber-400 via-orange-500 to-pink-500',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Mapbox', 'Redux'],
    summary: 'Map-based property search with saved searches and agent tools.',
    problem:
      'A regional brokerage had listings scattered across portals with no branded search experience and no lead capture.',
    solution:
      'I built a branded marketplace with map-based search (Mapbox), rich filters, saved searches with email alerts, and an agent dashboard to manage listings and leads.',
    result:
      'The brokerage now owns its search experience, captures leads directly, and gives agents a single place to manage listings.',
    highlights: [
      'Map + list search with clustering',
      'Saved searches with email alerts',
      'Agent listing & lead management',
      'Mortgage calculator & favorites',
    ],
    metrics: [
      { label: 'Leads / month', value: '+3x' },
      { label: 'Listings', value: '5k+' },
      { label: 'Avg. session', value: '6m 20s' },
    ],
    screenshots: [
      { src: shot('EstateHub — Map Search'), caption: 'Map-based search' },
      { src: shot('EstateHub — Listing'), caption: 'Property detail page' },
      { src: shot('EstateHub — Agent Dashboard'), caption: 'Agent dashboard' },
    ],
    liveUrl: '',
    repoUrl: 'https://github.com/your_username/estatehub',
    embeddable: false,
  },
  {
    id: 'learnloop',
    title: 'LearnLoop',
    tagline: 'Online learning platform with video & quizzes',
    category: 'SaaS',
    tags: ['Full-Stack', 'SaaS'],
    year: '2021',
    role: 'Full-Stack Developer',
    featured: false,
    accent: 'from-indigo-500 via-violet-500 to-fuchsia-500',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Mux', 'Stripe'],
    summary: 'Course platform with streaming video, quizzes and certificates.',
    problem:
      'An independent educator wanted to sell courses but was renting an expensive platform that took a big cut and limited branding.',
    solution:
      'I built a self-owned LMS with secure video streaming (Mux), drip-released lessons, quizzes, progress tracking, certificates, and Stripe subscriptions.',
    result:
      'The creator now owns their audience and content, keeps far more revenue, and ships new courses in minutes.',
    highlights: [
      'Secure streaming video with resume-watching',
      'Quizzes, progress tracking & certificates',
      'Stripe subscriptions & one-time purchases',
      'Drip scheduling & student dashboard',
    ],
    metrics: [
      { label: 'Revenue kept', value: '+92%' },
      { label: 'Students', value: '12k' },
      { label: 'Completion', value: '+27%' },
    ],
    screenshots: [
      { src: shot('LearnLoop — Course Player'), caption: 'Course video player' },
      { src: shot('LearnLoop — Dashboard'), caption: 'Student dashboard' },
      { src: shot('LearnLoop — Quiz'), caption: 'Quiz & certificate' },
    ],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/your_username/learnloop',
    embeddable: true,
  },
]
