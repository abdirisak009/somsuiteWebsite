/**
 * Home page copy (`/`). Rendered by `src/components/home/HomeLanding.tsx` and the
 * home sub-components. Icons, colours and gradients stay in code, aligned by index.
 */
const homeContent = {
  hero: {
    eyebrow: "Somsuite Technology Solutions LLC",
    titleStart: "Secure infrastructure.",
    titleHighlight: "Smarter operations.",
    leadStart: "Cloud, cybersecurity, and",
    leadHighlight: "AsuiteERP",
    leadEnd: "— one partner delivering strategy, implementation, and ongoing care.",
    primaryCtaLabel: "Talk to our team",
    primaryCtaHref: "/contact",
    secondaryCtaLabel: "Explore services",
    secondaryCtaHref: "/services",
    stats: [
      { value: "Mon–Fri", label: "Support hours" },
      { value: "14+", label: "ERP modules" },
      { value: "One", label: "Accountable partner" },
    ],
    viewModulesLabel: "View AsuiteERP modules",
    stackLabel: "What we run for you, from the network up",
    /** Drawn as a 3D stack: the first item is the top layer. */
    layers: [
      {
        name: "AsuiteERP",
        description: "Finance, inventory, sales and HR in one connected system.",
        href: "/products/flowerp",
      },
      {
        name: "Security",
        description: "Network security, endpoint protection and access control.",
        href: "/services/security",
      },
      {
        name: "Cloud",
        description: "Migration, storage and backups for your workloads.",
        href: "/services/cloud",
      },
      {
        name: "Network",
        description: "Design, cabling and Wi-Fi built for reliability.",
        href: "/services/networking",
      },
    ],
  },

  about: {
    eyebrow: "Who we are",
    titleStart: "What is",
    titleHighlight: "Somsuite?",
    titleEnd: "",
    subtitle:
      "A full-stack technology partner—designing, building, and running the systems that keep modern businesses secure and scalable.",
    pillars: [
      {
        title: "Strategy & Architecture",
        body: "Cloud, network, and security roadmaps aligned to your goals—every investment mapped to a clear outcome.",
      },
      {
        title: "Build & Integrate",
        body: "ERP, custom apps, and infrastructure delivered on schedule with Microsoft, Cisco, and Dell best practices.",
      },
      {
        title: "Managed Operations",
        body: "Monitoring, patching, and support during the hours agreed in your engagement—not a claim of round-the-clock staffed coverage.",
      },
    ],
    ctaLabel: "Learn more about us",
    ctaHref: "/about",
    /** Live-looking AsuiteERP dashboard beside the introduction. */
    erpDemo: {
      title: "AsuiteERP",
      sampleNote: "Sample data",
      linkLabel: "Explore AsuiteERP",
      linkHref: "/products/flowerp",
      /** Module names in the dashboard's menu, top to bottom. */
      modules: [
        "Overview",
        "Accounting",
        "Sales & POS",
        "Inventory",
        "Purchasing",
        "HR & Payroll",
        "CRM",
        "Manufacturing",
        "Reports",
      ],
    },
  },

  process: {
    eyebrow: "Our process",
    titleStart: "How we",
    titleHighlight: "work with you",
    titleEnd: "",
    subtitle:
      "From first conversation to long-term partnership—clear milestones, fast delivery, and outcomes built for enterprise.",
    stepLabelPrefix: "Step",
    /** Heading over each step's list of what the client receives. */
    deliverablesLabel: "What you get",
    steps: [
      {
        title: "Discover your needs",
        body: "We assess infrastructure, risks, and growth plans to define the right IT strategy.",
        deliverables: ["Review of your current IT", "List of risks to fix first", "Plan and quote"],
      },
      {
        title: "Design & deliver",
        body: "Our team implements cloud, network, security, and software solutions with minimal disruption.",
        deliverables: ["Project schedule", "Setup and data migration", "Training for your staff"],
      },
      {
        title: "Support & evolve",
        body: "Ongoing managed services and optimization so your technology scales with you.",
        deliverables: ["Monitoring and updates", "Help desk for your team", "Regular check-ins"],
      },
    ],
    ctaText: "Not sure where to start? We'll help you plan the first step.",
    ctaLabel: "Talk to our team",
    ctaHref: "/contact",
  },

  trust: {
    eyebrow: "How we work",
    titleStart: "Trusted by",
    titleHighlight: "growing businesses",
    titleEnd: "",
    stats: [
      { value: "Scoped", label: "Every engagement", hintText: "Coverage and response defined in writing" },
      { value: "Mon–Fri", label: "Published hours", hintText: "Saturday hours are listed on Contact" },
      { value: "Support", label: "Compliance help", hintText: "For the client's environment and scope" },
    ],
  },

  services: {
    eyebrow: "What we deliver",
    titleStart: "Our",
    titleHighlight: "services",
    titleEnd: "",
    subtitle:
      "End-to-end IT for modern enterprises—network, cloud, security, and managed operations under one roof.",
    cardLinkLabel: "Explore",
    items: [
      { title: "Corporate Networking", description: "Robust infrastructure for seamless connectivity.", href: "/services/networking" },
      { title: "Cloud Computing", description: "Secure, scalable migration and optimization.", href: "/services/cloud" },
      { title: "Managed Services", description: "IT management and proactive support during agreed hours.", href: "/services/managed" },
      { title: "IT Security", description: "Advanced protection and compliance.", href: "/services/security" },
    ],
    viewAllLabel: "View all services",
    viewAllHref: "/services",
  },

  projects: {
    eyebrow: "Portfolio",
    titleStart: "Our",
    titleHighlight: "projects",
    titleEnd: "",
    subtitle:
      "Websites and platforms we've designed and built—live products for consulting, education, engineering, and enterprise.",
    /** The projects themselves are managed in Dashboard → Projects. */
    viewProjectLabel: "View project",
    visitWebsiteLabel: "Visit website",
    viewAllLabel: "Explore all projects",
    viewAllHref: "/projects",
  },

  cta: {
    eyebrow: "Let's build together",
    titleStart: "Partner with",
    titleHighlight: "Somsuite",
    titleEnd: "today",
    subtitle:
      "Strategy, implementation, and managed support—one team for cloud, security, ERP, and everything in between.",
    primaryCtaLabel: "Schedule a consultation",
    primaryCtaHref: "/contact",
    secondaryCtaLabel: "Request a service",
    secondaryCtaHref: "/request",
  },

  erpModulesDialog: {
    title: "Somsuite ERP Modules",
    description: "Comprehensive modules to run your entire business",
    tabLabel: "All Modules",
    modules: [
      { title: "Purchasing", description: "Procurement, vendors, and purchase orders." },
      { title: "Customer Web Portal", description: "Self-service orders, invoices, and tracking." },
      { title: "CRM & Sales", description: "Pipeline, leads, and opportunity management." },
      { title: "Manufacturing", description: "BOMs, work orders, and production scheduling." },
      { title: "Distribution", description: "Warehouse, shipping, and route optimization." },
      { title: "Finance", description: "GL, budgeting, and financial reporting." },
      { title: "Dashboards", description: "Real-time BI and customizable analytics." },
      { title: "Time & Projects", description: "Time tracking and project accounting." },
      { title: "Accounting", description: "Chart of accounts and financial statements." },
      { title: "POS", description: "Point of sale with inventory integration." },
      { title: "Billing", description: "Recurring billing and collections." },
      { title: "Inventory", description: "Multi-location and lot control." },
      { title: "CRM", description: "Contacts, activities, and email integration." },
      { title: "HRM", description: "Payroll, attendance, and performance." },
    ],
    learnMoreLabel: "Learn more about Asuit ERP",
    learnMoreHref: "/products/flowerp",
  },
};

export type HomeContent = typeof homeContent;
export default homeContent;
