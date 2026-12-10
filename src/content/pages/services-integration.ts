const servicesIntegrationContent = {
  hero: {
    titleStart: "System",
    titleHighlight: "Integration",
    subtitle:
      "Connect your diverse systems and applications into a unified, efficient technology ecosystem that works seamlessly together.",
    ctaLabel: "Integrate Your Systems",
    ctaHref: "/contact",
  },
  solutions: {
    titleStart: "Integration",
    titleHighlight: "Solutions",
    subtitle: "Connecting your technology for maximum efficiency",
    items: [
      {
        title: "Application Integration",
        description:
          "Connect different software applications to share data and functionality seamlessly across your organization.",
      },
      {
        title: "API Development & Integration",
        description:
          "Custom API development and third-party API integration to enable communication between systems.",
      },
      {
        title: "Enterprise Service Bus (ESB)",
        description:
          "Implement ESB architecture for centralized integration of multiple applications and services.",
      },
      {
        title: "Data Integration",
        description:
          "Consolidate data from multiple sources into a unified view for better business intelligence.",
      },
    ],
  },
  commonIntegrations: {
    titleStart: "What We",
    titleHighlight: "Integrate",
    subtitle: "Common system integrations we implement",
    items: [
      {
        title: "CRM Systems",
        description:
          "Integrate customer relationship management with other business systems for unified customer data.",
      },
      {
        title: "ERP Solutions",
        description:
          "Connect enterprise resource planning with accounting, inventory, and other core systems.",
      },
      {
        title: "E-commerce Platforms",
        description: "Link online stores with inventory management, accounting, and shipping systems.",
      },
      {
        title: "Payment Gateways",
        description: "Secure integration of payment processing with your business applications.",
      },
      {
        title: "Marketing Tools",
        description:
          "Connect marketing automation, email, and analytics platforms with CRM and sales systems.",
      },
      {
        title: "HR Systems",
        description: "Integrate payroll, time tracking, and employee management applications.",
      },
      {
        title: "Cloud Services",
        description: "Connect cloud applications with on-premise systems for hybrid environments.",
      },
      {
        title: "Business Intelligence",
        description:
          "Integrate BI tools with data sources for comprehensive reporting and analytics.",
      },
      {
        title: "Communication Tools",
        description: "Link email, chat, and collaboration platforms with business applications.",
      },
    ],
  },
  benefits: {
    titleStart: "Benefits of",
    titleHighlight: "Integration",
    items: [
      {
        title: "Improved Efficiency",
        description: "Eliminate manual data entry and automate workflows across systems",
      },
      {
        title: "Better Data Accuracy",
        description: "Reduce errors from duplicate data entry and ensure consistency",
      },
      { title: "Enhanced Visibility", description: "Get a complete view of your business with unified data" },
      {
        title: "Cost Savings",
        description: "Reduce operational costs through automation and efficiency gains",
      },
      {
        title: "Faster Decision Making",
        description: "Access real-time data across systems for informed decisions",
      },
      {
        title: "Scalability",
        description: "Easily add new systems without disrupting existing integrations",
      },
    ],
  },
  process: {
    title: "Integration Process",
    steps: [
      {
        title: "Discovery",
        description: "Analyze your current systems, workflows, and integration requirements.",
      },
      {
        title: "Design",
        description: "Create integration architecture and define data flows between systems.",
      },
      {
        title: "Development",
        description: "Build custom connectors, APIs, and integration middleware.",
      },
      {
        title: "Testing",
        description: "Thoroughly test integrations to ensure data accuracy and reliability.",
      },
      {
        title: "Deployment",
        description: "Roll out integrations with minimal disruption to operations.",
      },
      {
        title: "Support",
        description: "Ongoing monitoring and maintenance to keep integrations running smoothly.",
      },
    ],
  },
  cta: {
    title: "Ready to Connect Your Systems?",
    subtitle: "Let us help you create a unified technology ecosystem",
    buttonLabel: "Discuss Integration",
    buttonHref: "/contact",
  },
};

export type ServicesIntegrationContent = typeof servicesIntegrationContent;
export default servicesIntegrationContent;
