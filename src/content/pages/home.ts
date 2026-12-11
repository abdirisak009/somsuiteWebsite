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
  },

  hubDiagram: {
    centerLabel: "Somsuite",
    nodes: ["Cloud", "Security", "Network", "Managed", "ERP", "Support"],
  },

  process: {
    eyebrow: "Our process",
    titleStart: "How we",
    titleHighlight: "work with you",
    titleEnd: "",
    subtitle:
      "From first conversation to long-term partnership—clear milestones, fast delivery, and outcomes built for enterprise.",
    stepLabelPrefix: "Step",
    steps: [
      {
        title: "Discover your needs",
        body: "We assess infrastructure, risks, and growth plans to define the right IT strategy.",
      },
      {
        title: "Design & deliver",
        body: "Our team implements cloud, network, security, and software solutions with minimal disruption.",
      },
      {
        title: "Support & evolve",
        body: "Ongoing managed services and optimization so your technology scales with you.",
      },
    ],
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

  erp: {
    eyebrow: "Flagship platform",
    titleStart: "",
    titleHighlight: "AsuiteERP",
    titleEnd: "& custom software",
    subtitle:
      "One cloud-ready system for purchasing, inventory, finance, CRM, manufacturing, POS, billing, HRM, and more—14+ modules that work together out of the box.",
    previewModuleCount: 8,
    moreModulesLabel: "+6 more",
    exploreModulesLabel: "Explore all modules",
    productLinkLabel: "View AsuiteERP",
    productLinkHref: "/products/flowerp",
  },

  erpPreview: {
    brandLabel: "AsuiteERP",
    sectionLabel: "Operations",
    liveBadgeLabel: "Live sync",
    chartTitle: "Sales velocity (12 wk)",
    chartDelta: "+18.2% YoY",
    views: [
      {
        navLabel: "Dashboard",
        context: "Operations overview",
        kpis: [
          { label: "Today's sales", value: "$24,680", delta: "+12.4%", up: true },
          { label: "Stock on hand", value: "18,420", delta: "98% accuracy", up: true },
          { label: "Open orders", value: "142", delta: "8 due today", up: false },
        ],
        bars: [42, 58, 48, 72, 65, 88, 76, 92, 84, 95, 78, 100],
        rows: [
          { name: "#100 Trays", value: "712 case" },
          { name: "BBQ Sauce", value: "3,508 case" },
          { name: "1 Oz Cups", value: "3,006 case" },
        ],
      },
      {
        navLabel: "Sales & POS",
        context: "Sales & POS",
        kpis: [
          { label: "POS revenue", value: "$8,240", delta: "+6.2%", up: true },
          { label: "Transactions", value: "386", delta: "vs yesterday", up: true },
          { label: "Returns", value: "12", delta: "-3", up: true },
        ],
        bars: [35, 52, 61, 55, 70, 68, 82, 74, 90, 86, 94, 98],
        rows: [
          { name: "Lane 1 · Card", value: "$4.1k" },
          { name: "Lane 2 · Cash", value: "$2.8k" },
          { name: "Online orders", value: "94" },
        ],
      },
      {
        navLabel: "Inventory",
        context: "Inventory control",
        kpis: [
          { label: "SKUs active", value: "2,840", delta: "+24 new", up: true },
          { label: "Low stock", value: "18", delta: "reorder now", up: false },
          { label: "Transfers", value: "56", delta: "in transit", up: true },
        ],
        bars: [50, 45, 62, 58, 71, 69, 75, 80, 77, 85, 82, 88],
        rows: [
          { name: "Warehouse A", value: "12.4k units" },
          { name: "Warehouse B", value: "5.9k units" },
          { name: "Lot #8842", value: "exp 14d" },
        ],
      },
      {
        navLabel: "Finance",
        context: "Finance & GL",
        kpis: [
          { label: "Cash position", value: "$1.2M", delta: "+4.1%", up: true },
          { label: "AP due", value: "$84k", delta: "7 vendors", up: false },
          { label: "AR collected", value: "$210k", delta: "this week", up: true },
        ],
        bars: [38, 44, 52, 60, 58, 66, 72, 70, 78, 85, 90, 96],
        rows: [
          { name: "GL · Revenue", value: "posted" },
          { name: "Budget Q2", value: "on track" },
          { name: "Tax prep", value: "scheduled" },
        ],
      },
      {
        navLabel: "CRM & Sales",
        context: "CRM pipeline",
        kpis: [
          { label: "Open deals", value: "47", delta: "$1.8M", up: true },
          { label: "Win rate", value: "34%", delta: "+2 pts", up: true },
          { label: "Follow-ups", value: "23", delta: "due today", up: false },
        ],
        bars: [30, 40, 55, 50, 68, 72, 65, 88, 82, 91, 87, 93],
        rows: [
          { name: "Acme Corp", value: "proposal" },
          { name: "Northline", value: "negotiation" },
          { name: "Summit LLC", value: "qualified" },
        ],
      },
      {
        navLabel: "Manufacturing",
        context: "Manufacturing",
        kpis: [
          { label: "Work orders", value: "28", delta: "6 active", up: true },
          { label: "Yield", value: "96.2%", delta: "+0.4%", up: true },
          { label: "Downtime", value: "1.2h", delta: "today", up: true },
        ],
        bars: [45, 48, 52, 58, 62, 70, 74, 76, 80, 86, 88, 92],
        rows: [
          { name: "WO-1042", value: "in progress" },
          { name: "BOM · Assembly", value: "verified" },
          { name: "QC batch", value: "passed" },
        ],
      },
      {
        navLabel: "Reports",
        context: "Analytics & BI",
        kpis: [
          { label: "Dashboards", value: "12", delta: "live", up: true },
          { label: "Exports", value: "84", delta: "this month", up: true },
          { label: "Alerts", value: "3", delta: "configured", up: false },
        ],
        bars: [55, 60, 58, 75, 78, 82, 88, 85, 92, 96, 94, 100],
        rows: [
          { name: "Sales velocity", value: "12 wk" },
          { name: "Margin report", value: "ready" },
          { name: "Exec summary", value: "scheduled" },
        ],
      },
    ],
    moduleChips: [
      "Purchasing",
      "Web Portal",
      "CRM & Sales",
      "Manufacturing",
      "Distribution",
      "Finance",
      "Dashboards",
      "Projects",
      "Accounting",
      "POS",
      "Billing",
      "Inventory",
      "CRM",
      "HRM",
    ],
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
