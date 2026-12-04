// Seed data only — used once by the admin dashboard's "Seed from static data"
// button to populate the Firestore "projects" collection. The live site reads
// from Firestore (src/hooks/useProjects.js), not this file.
export const projects = [
  {
    id: 'clawback-hour',
    name: 'Clawback Hour',
    accent: '#34d399',
    description:
      'Free first-hour kit for people in India right after an online scam: one question, then six calm steps, with the 1930 helpline one tap away on every screen, even offline. On-device AI reads the scam message, and the person confirms every value. English and Telugu, open source.',
    tech: ['React', 'PWA', 'Gemini Nano', 'Firebase AI Logic', 'Kiro'],
    status: 'Live and free · 3,307 automated tests · built for Kiroween 2026',
    link: 'https://clawback-hour.netlify.app',
    linkLabel: 'Open the app',
    proves: 'Can ship a safety-critical, spec-first product with AI that never decides for the user',
  },
  {
    id: 'toolmark',
    name: 'Toolmark',
    accent: '#f59e0b',
    description:
      'Open-source Kiro Power that checks every ticked Kiro spec task against the owner\'s own test, run outside the agent, and records each claim in a hash-chained ledger. Verdicts: PROVEN, CONTRADICTED, NOT_PROVEN or UNKNOWN. Toolmark checked its own Kiro build: 65 of 71 ticks PROVEN, 0 CONTRADICTED, 6 UNKNOWN.',
    tech: ['Node.js', 'Kiro hooks', 'MCP', 'Kiro Power', 'fast-check'],
    status: 'Open source · 464 automated tests · built for Kiroween 2026',
    link: 'https://github.com/DataAnalyst-glitch/Toolmark',
    linkLabel: 'View on GitHub',
    proves: 'Can build developer tools that make an AI agent prove its work',
  },
  {
    id: 'digihostel',
    name: 'DigiHostel',
    accent: '#facc15',
    description:
      'Multi-tenant SaaS hostel management app — any hostel can sign up and use it. Role-based dashboards for Warden, Student, and Parent, with location-verified attendance, fee tracking, outing pass approval, and notices & complaints.',
    tech: ['Python', 'FastAPI', 'Supabase', 'Android'],
    status: 'Live on Play Store · used by 2 hostels',
    link: 'https://play.google.com/store/apps/details?id=com.pathurivenkat.digihostel',
    linkLabel: 'View on Play Store',
    proves: 'Can design multi-tenant SaaS systems with role-based access control',
  },
  {
    id: 'srdevelopers',
    name: 'srdevelopers.live',
    accent: '#22d3ee',
    description: 'Business website built for a real estate client — delivered, live, and hosted.',
    tech: [],
    status: 'Delivered to a paying client · live and hosted',
    link: 'https://srdevelopers.live',
    linkLabel: 'Visit Site',
    proves: 'Can take a client brief and deliver a finished, deployed website',
  },
  {
    id: 'pranavis-boutique',
    name: "Pranavi's Boutique",
    accent: '#f472b6',
    description:
      'E-commerce website with inventory tracking and an analytics dashboard, built for a client.',
    tech: ['Supabase', 'Vercel'],
    status: '~90% complete · payment gateway integration remaining',
    link: null,
    linkLabel: 'Screenshot',
    proves: 'Can build e-commerce systems — catalogs, inventory, dashboards',
  },
  {
    id: 'review-pulse-ai',
    name: 'Review Pulse AI',
    accent: '#a3e635',
    description:
      'AI tool that analyzes up to 300 competitor product reviews from Amazon and Flipkart, producing a sentiment breakdown of pros and cons.',
    tech: [],
    status: null,
    link: null,
    linkLabel: 'Demo',
    proves: 'Can build practical AI/data tools for real business problems',
  },
  {
    id: 'hostelos',
    name: 'HostelOS',
    accent: '#fb923c',
    description:
      'Web-based hostel management system built for a real hostel (Karthikeya Hostel) — live attendance dashboard with inside/outside count, veg/non-veg meal tracking, smart gate check-in with student search, geo-fencing for location-verified check-ins, admin panel, and student roster.',
    tech: ['Web App', 'Real-Time Dashboard'],
    status: 'Live and in use by a real hostel',
    link: 'https://karthikeyahostel.in',
    linkLabel: 'Visit Site',
    proves: 'Can build and deploy a live operational tool a real business depends on daily, not just a demo',
  },
]

// Flagship product, shown first even before the Firestore list is updated.
export const featuredProject = projects[0]
export const featuredProjects = projects.slice(0, 2)
