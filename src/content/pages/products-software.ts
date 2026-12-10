const productsSoftwareContent = {
  hero: {
    badge: "Authorized Distributor",
    titleStart: "Software",
    titleHighlight: "Licensing",
    subtitle:
      "Genuine software licenses from leading vendors. Ensure compliance and maximize productivity.",
    ctaLabel: "Get Licensing Quote",
    ctaHref: "/contact",
  },
  categories: {
    titleStart: "License",
    titleHighlight: "Categories",
    subtitle: "Comprehensive software licensing for all business needs",
    items: [
      {
        title: "Microsoft Licensing",
        description:
          "Complete Microsoft software solutions including Windows, Office 365, and Server licenses",
        licenses: ["Windows Server", "Microsoft 365", "SQL Server", "Visual Studio", "Azure Credits"],
      },
      {
        title: "Security Software",
        description: "Enterprise-grade security solutions to protect your business",
        licenses: ["Antivirus Solutions", "Endpoint Protection", "Email Security", "Backup Software", "VPN Licenses"],
      },
      {
        title: "Cloud Subscriptions",
        description: "Cloud platform subscriptions and SaaS solutions",
        licenses: ["Microsoft Azure", "AWS Credits", "Google Cloud", "Salesforce", "Adobe Creative Cloud"],
      },
      {
        title: "Development Tools",
        description: "Professional development and design software licenses",
        licenses: ["JetBrains Suite", "Adobe Creative Suite", "AutoCAD", "SolidWorks", "Development IDEs"],
      },
    ],
  },
  popularProducts: {
    titleStart: "Popular",
    titleHighlight: "Products",
    subtitle: "Most requested software licenses by our clients",
    items: [
      { name: "Microsoft 365 Business", type: "Per User/Month" },
      { name: "Windows Server 2022", type: "Perpetual License" },
      { name: "Adobe Creative Cloud", type: "Team License" },
      { name: "AutoCAD", type: "Annual Subscription" },
      { name: "SQL Server Standard", type: "Core-based License" },
      { name: "VMware vSphere", type: "Per CPU License" },
    ],
  },
  benefits: {
    titleStart: "Why License",
    titleHighlight: "With Us?",
    items: [
      {
        title: "Genuine Licenses",
        description: "100% authentic software licenses from authorized distributors",
      },
      {
        title: "Compliance Assured",
        description: "Stay compliant with proper licensing and documentation",
      },
      {
        title: "Volume Discounts",
        description: "Special pricing for bulk and enterprise licensing",
      },
    ],
  },
  cta: {
    titleStart: "Need Software",
    titleHighlight: "Licenses?",
    description: "Contact us for competitive pricing and licensing consultation",
    buttonLabel: "Request Quote",
    buttonHref: "/contact",
  },
};

export type ProductsSoftwareContent = typeof productsSoftwareContent;
export default productsSoftwareContent;
