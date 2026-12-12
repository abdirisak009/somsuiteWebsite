const servicesNetworkingContent = {
  hero: {
    eyebrow: "Networking service",
    titleStart: "Corporate",
    titleHighlight: "Networking",
    subtitle:
      "Enterprise-grade networking infrastructure designed for reliability, performance, and scalability. Build a foundation that supports your business growth.",
    ctaLabel: "Get Started",
    ctaHref: "/contact",
    secondaryCtaLabel: "See how we work",
    secondaryCtaHref: "#approach",
  },
  diagram: {
    title: "Your network",
    note: "Sample view",
    status: "All links up",
    nodes: ["Internet", "Firewall", "Core switch", "Office LAN", "Wi-Fi", "Servers"],
  },
  services: {
    titleStart: "Networking",
    titleHighlight: "Services",
    subtitle: "Comprehensive solutions for all your networking needs",
    items: [
      {
        title: "Network Design & Planning",
        description:
          "Custom network architecture designed specifically for your business requirements and future growth.",
      },
      {
        title: "Network Implementation",
        description:
          "Professional installation and configuration of routers, switches, and other network equipment.",
      },
      {
        title: "Network Security",
        description:
          "Multi-layered security solutions including firewalls, VPNs, and intrusion detection systems.",
      },
      {
        title: "Network Monitoring",
        description:
          "Monitoring and management during agreed hours, aimed at performance and timely issue handling.",
      },
      {
        title: "Network Optimization",
        description:
          "Performance tuning and optimization to maximize speed, reliability, and efficiency.",
      },
      {
        title: "Network Support",
        description: "Ongoing support and maintenance to keep your network running smoothly.",
      },
    ],
  },
  whyChooseUs: {
    titleStart: "Why Choose Our",
    titleHighlight: "Networking Services",
    items: [
      "Certified network engineers with years of experience",
      "Partnerships with leading equipment manufacturers",
      "Scalable solutions that grow with your business",
      "Proactive monitoring and maintenance",
      "Fast response times and expert support",
      "Cost-effective solutions with maximum ROI",
    ],
  },
  approach: {
    title: "Our Approach",
    subtitle: "From the first site visit to the support that follows.",
    steps: [
      {
        title: "Assessment",
        description: "We analyze your current infrastructure and business requirements.",
      },
      { title: "Design", description: "Create a customized network solution tailored to your needs." },
      {
        title: "Implementation",
        description: "Professional deployment with minimal disruption to operations.",
      },
      { title: "Support", description: "Ongoing management and optimization for peak performance." },
    ],
  },
  cta: {
    title: "Ready to Upgrade Your Network?",
    subtitle: "Let our experts design a network solution perfect for your business",
    buttonLabel: "Schedule Consultation",
    buttonHref: "/contact",
  },
};

export type ServicesNetworkingContent = typeof servicesNetworkingContent;
export default servicesNetworkingContent;
