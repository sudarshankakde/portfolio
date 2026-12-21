export const APPROACH_STEPS = [
  {
    id: "discovery",
    number: "01",
    shortTitle: "Discovery",
    label: "01. Discovery & Strategy",
    heading: "Understand the Core Problem",
    summary:
      "Deep dive into product goals, target audience, technical constraints, and defining MVP requirements.",
    details:
      "Before writing a single line of code, I map out the problem space, clarify success metrics, and separate must-have MVP workflows from nice-to-haves so engineering effort goes where it matters most.",
    icon: "💡",
    deliverables: [
      "User journeys & core feature scope",
      "Technical feasibility & constraint review",
      "Clear milestones & MVP roadmap",
    ],
    tags: ["Research", "Strategy", "Scope"],
    cardSummary:
      "Analyzing requirements, system constraints, user journeys, and establishing key milestones.",
  },
  {
    id: "architecture",
    number: "02",
    shortTitle: "Architecture",
    label: "02. Architecture & Design",
    heading: "Component & Database Blueprint",
    summary:
      "Craft clean React component trees, design systems, RESTful Django backend APIs, and efficient database schemas.",
    details:
      "I design the data flow end-to-end—API contracts, normalized schemas, caching boundaries, and reusable UI primitives—so the codebase stays predictable as features scale.",
    icon: "🎨",
    deliverables: [
      "Database schema & API contract design",
      "Modular React component hierarchy",
      "Responsive layout & design token plan",
    ],
    tags: ["UI/UX", "APIs", "DB Schema"],
    cardSummary:
      "Structuring API schemas, reusable React components, and responsive design systems.",
  },
  {
    id: "execution",
    number: "03",
    shortTitle: "Execution",
    label: "03. Development & Polish",
    heading: "Clean Code & Smooth Interactions",
    summary:
      "Iterative building with modern WebGL/Canvas micro-animations, accessible UI, state management, and strict performance checks.",
    details:
      "Features ship in tight, testable slices with clear error handling, loading states, and responsive polish—pairing solid backend reliability with fluid, purposeful frontend motion.",
    icon: "⚡",
    deliverables: [
      "Clean, modular frontend & backend code",
      "Purposeful animations & micro-interactions",
      "Performance, state & accessibility checks",
    ],
    tags: ["React", "Django", "WebGL"],
    cardSummary:
      "Writing clean modular code, adding micro-interactions, and optimizing bundle performance.",
  },
  {
    id: "deployment",
    number: "04",
    shortTitle: "Deployment",
    label: "04. Deployment & Growth",
    heading: "Launch, Audit & Scale",
    summary:
      "Production deployment on VPS with Nginx/Gunicorn, SSL certificates, performance optimization, and continuous updates.",
    details:
      "Shipping is only the start. I harden production with HTTPS, reverse proxying, monitoring, and real-user analytics, then iterate quickly on bottlenecks and feedback.",
    icon: "🚀",
    deliverables: [
      "VPS setup with Nginx, Gunicorn & SSL",
      "Caching, bundle & query optimization",
      "Analytics, uptime & iterative updates",
    ],
    tags: ["Nginx", "VPS", "Analytics"],
    cardSummary:
      "Production VPS hosting, SSL security, performance tuning, and analytics integration.",
  },
];
