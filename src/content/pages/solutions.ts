const solutionsContent = {
  hero: {
    badge: "Products & Solutions",
    title: "Enterprise platforms, ready to deploy.",
    subtitle:
      "Production-grade products you can adopt as-is, extend, or use as the foundation for your own SaaS.",
  },
  products: {
    integrationsLabel: "Integrations:",
    ctaLabel: "Request demo",
    ctaHref: "/contact",
    items: [
      {
        name: "Somsuite CRM",
        description: "Sales pipelines, AI-assisted outreach and unified customer 360 view.",
        features: ["Pipeline automation", "AI lead scoring", "Omnichannel inbox"],
        integrations: ["Salesforce", "HubSpot", "Slack"],
      },
      {
        name: "Asuite ERP",
        description: "End-to-end finance, procurement and operations for mid-market and enterprise.",
        features: ["GL & multi-entity", "Procure-to-pay", "Real-time analytics"],
        integrations: ["SAP", "Oracle", "QuickBooks"],
      },
      {
        name: "Inventory Manager",
        description: "Real-time stock visibility across warehouses, stores and 3PLs.",
        features: ["Barcode & RFID", "Demand forecasting", "Multi-warehouse"],
        integrations: ["Shopify", "Amazon", "NetSuite"],
      },
      {
        name: "HR Suite",
        description: "Recruiting, onboarding, payroll and performance — in one platform.",
        features: ["ATS & onboarding", "Payroll engine", "OKRs & reviews"],
        integrations: ["BambooHR", "Workday", "Greenhouse"],
      },
      {
        name: "Fleet Management",
        description: "GPS, telematics and maintenance automation for modern fleets.",
        features: ["Live GPS tracking", "Predictive maintenance", "Driver scoring"],
        integrations: ["Geotab", "Samsara", "fuel cards"],
      },
      {
        name: "SaaS Builder",
        description: "White-label foundation for shipping multi-tenant SaaS in weeks.",
        features: ["Multi-tenant", "Billing & metering", "Admin & analytics"],
        integrations: ["Stripe", "Auth0", "Postgres"],
      },
    ],
  },
  cta: {
    title: "Need something tailored?",
    description:
      "Every platform can be extended or white-labeled. Tell us what you're building and we'll map it to the right foundation.",
    primaryLabel: "Talk to Us",
    primaryHref: "/contact",
    secondaryLabel: "Explore Services",
    secondaryHref: "/services",
  },
};

export type SolutionsContent = typeof solutionsContent;
export default solutionsContent;
