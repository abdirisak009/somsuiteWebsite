const servicesManagedContent = {
  hero: {
    titleStart: "Managed",
    titleHighlight: "Services",
    subtitle:
      "Proactive IT management and support to keep your systems running smoothly. Focus on your business while we handle the technology.",
    ctaLabel: "Get Started",
    ctaHref: "/contact",
  },
  management: {
    titleStart: "Comprehensive IT",
    titleHighlight: "Management",
    subtitle: "Complete technology oversight for your business",
    items: [
      {
        title: "System monitoring",
        description:
          "Monitoring to identify issues before they affect the business. Hours and response expectations are set in the service agreement.",
      },
      {
        title: "Help Desk Support",
        description: "Responsive technical support for your team whenever they need assistance.",
      },
      {
        title: "Patch Management",
        description: "Regular updates and patches to keep all systems secure and up-to-date.",
      },
      {
        title: "Backup & Recovery",
        description: "Automated backups and tested disaster recovery procedures to protect your data.",
      },
      {
        title: "Performance Optimization",
        description: "Continuous tuning and optimization to ensure peak system performance.",
      },
      {
        title: "Security Management",
        description: "Proactive security measures including antivirus, firewall, and threat monitoring.",
      },
      {
        title: "Asset Management",
        description: "Complete tracking and lifecycle management of all IT assets and licenses.",
      },
      {
        title: "Compliance Support",
        description: "Help maintain compliance with industry regulations and standards.",
      },
      {
        title: "Strategic Planning",
        description: "Long-term IT strategy and roadmap aligned with business goals.",
      },
    ],
  },
  benefits: {
    titleStart: "Benefits of",
    titleHighlight: "Managed Services",
    items: [
      {
        title: "Predictable Costs",
        description: "Fixed monthly fees make budgeting easier and more predictable",
      },
      {
        title: "Reduced Downtime",
        description: "Proactive monitoring prevents issues before they cause problems",
      },
      {
        title: "Experienced team",
        description:
          "Access to professionals assigned to the service. We name a certification only when it is current and held by someone doing that work.",
      },
      { title: "Focus on Business", description: "Spend time on core business instead of IT issues" },
      { title: "Scalability", description: "Services grow with your business needs" },
      {
        title: "Clear coverage",
        description: "Monitoring and maintenance during the hours agreed in your service agreement",
      },
    ],
  },
  commitments: {
    title: "Service commitments",
    description:
      "Response time, uptime, monitoring hours, and support limits are defined in a written agreement for the systems Somsuite manages. They are not published here as a guarantee.",
    rows: [
      { label: "Response time", value: "Defined in writing" },
      { label: "Uptime", value: "Set in the agreement" },
      { label: "Monitoring", value: "Agreed hours" },
      { label: "Support", value: "Scoped to the engagement" },
      { label: "Reporting", value: "As agreed" },
    ],
  },
  tiers: {
    titleStart: "Service",
    titleHighlight: "Tiers",
    subtitle: "Choose the level of support that fits your needs",
    recommendedBadge: "Recommended",
    buttonLabel: "Get Started",
    buttonHref: "/contact",
    items: [
      {
        name: "Essential",
        price: "Starting at",
        recommended: false,
        features: [
          "Business hours support",
          "Basic monitoring",
          "Patch management",
          "Monthly reporting",
          "Email support",
        ],
      },
      {
        name: "Professional",
        price: "Contact us",
        recommended: true,
        features: [
          "Monitoring during agreed hours",
          "Priority support",
          "Advanced security",
          "Weekly reporting",
          "Phone & email support",
          "Proactive optimization",
        ],
      },
      {
        name: "Enterprise",
        price: "Custom pricing",
        recommended: false,
        features: [
          "Dedicated account manager",
          "Custom SLA",
          "On-site support",
          "Real-time reporting",
          "Strategic IT planning",
          "Complete management",
        ],
      },
    ],
  },
  cta: {
    title: "Ready to Simplify Your IT Management?",
    subtitle: "Let us handle your technology so you can focus on growing your business",
    buttonLabel: "Schedule Consultation",
    buttonHref: "/contact",
  },
};

export type ServicesManagedContent = typeof servicesManagedContent;
export default servicesManagedContent;
