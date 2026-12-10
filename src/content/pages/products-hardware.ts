const productsHardwareContent = {
  hero: {
    badge: "Enterprise Hardware",
    titleStart: "Hardware",
    titleHighlight: "Solutions",
    subtitle:
      "Premium business hardware from leading manufacturers. Built for performance, reliability, and growth.",
    ctaLabel: "Request Quote",
    ctaHref: "/contact",
  },
  categories: {
    titleStart: "Product",
    titleHighlight: "Categories",
    subtitle: "Comprehensive hardware solutions for every business need",
    items: [
      {
        title: "Servers & Storage",
        description:
          "Enterprise-grade servers and storage solutions for optimal performance and scalability",
        features: ["Dell PowerEdge Servers", "HP ProLiant Systems", "NetApp Storage", "SAN & NAS Solutions"],
      },
      {
        title: "Workstations & PCs",
        description: "High-performance workstations and desktop computers for business productivity",
        features: ["Dell Precision", "HP Z Workstations", "Business Desktop PCs", "Gaming & CAD Systems"],
      },
      {
        title: "Network Equipment",
        description: "Professional networking hardware for reliable and secure connectivity",
        features: ["Cisco Switches & Routers", "Ubiquiti Access Points", "Firewalls", "Load Balancers"],
      },
      {
        title: "Data Center Equipment",
        description: "Complete data center infrastructure solutions for modern enterprises",
        features: ["Rack Systems", "UPS & Power Distribution", "Cooling Solutions", "Cable Management"],
      },
    ],
  },
  brands: {
    titleStart: "Trusted",
    titleHighlight: "Brands",
    subtitle: "We partner with industry-leading manufacturers",
    items: ["Dell", "HP", "Cisco", "Lenovo", "Microsoft", "Intel", "AMD", "NetApp", "Ubiquiti", "APC"],
  },
  benefits: {
    titleStart: "Why Choose",
    titleHighlight: "Our Hardware?",
    items: [
      {
        title: "Warranty & Support",
        description: "Comprehensive warranty coverage and technical support for all hardware",
      },
      {
        title: "Quick Deployment",
        description: "Fast installation and configuration to minimize downtime",
      },
      {
        title: "Scalable Solutions",
        description: "Hardware that grows with your business needs",
      },
    ],
  },
  cta: {
    titleStart: "Ready to Upgrade Your",
    titleHighlight: "Hardware?",
    description: "Get a customized quote for your business hardware needs",
    buttonLabel: "Contact Sales Team",
    buttonHref: "/contact",
  },
};

export type ProductsHardwareContent = typeof productsHardwareContent;
export default productsHardwareContent;
