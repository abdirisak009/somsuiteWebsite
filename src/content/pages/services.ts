const servicesContent = {
  hero: {
    badge: "Services",
    title: "Everything you need to build, secure and scale.",
    subtitle:
      "A complete portfolio of engineering, cloud, security and AI services delivered by senior teams.",
  },
  servicesGrid: {
    cardLinkLabel: "Discuss this service",
    cardLinkHref: "/contact",
    items: [
      {
        title: "Software Development",
        description: "Custom enterprise platforms engineered for scale, performance and longevity.",
        features: ["API & microservices", "DevSecOps pipelines", "Performance engineering"],
      },
      {
        title: "Web & Mobile Applications",
        description: "Beautifully designed, accessible products across web, iOS and Android.",
        features: ["React & Next.js", "iOS / Android native", "Cross-platform Flutter"],
      },
      {
        title: "Cloud Solutions",
        description: "Architecture, migration and modernization across AWS, Azure and GCP.",
        features: ["Lift-and-shift to cloud-native", "Kubernetes & serverless", "FinOps cost optimization"],
      },
      {
        title: "Cybersecurity Services",
        description: "Offensive testing, defensive architecture and compliance programs.",
        features: ["Penetration testing", "Zero-trust architecture", "Compliance & readiness"],
      },
      {
        title: "Security Monitoring",
        description:
          "Threat monitoring and incident response, with hours and scope defined in the engagement.",
        features: ["SIEM/SOAR engineering", "MDR & XDR", "Tabletop & IR playbooks"],
      },
      {
        title: "IT Consulting",
        description: "Strategy, architecture and governance for technology leaders.",
        features: ["Digital strategy", "Enterprise architecture", "Vendor selection"],
      },
      {
        title: "AI & Automation",
        description: "Production-grade LLM agents, RAG pipelines and intelligent automation.",
        features: ["LLM agent platforms", "RAG & vector search", "RPA & workflow AI"],
      },
      {
        title: "Managed IT Services",
        description: "Proactive operations and support for distributed organizations.",
        features: ["Helpdesk support", "Endpoint management", "Identity & access"],
      },
      {
        title: "Infrastructure Solutions",
        description: "On-prem, hybrid and edge infrastructure designed for resilience.",
        features: ["Data center modernization", "Network engineering", "Disaster recovery"],
      },
    ],
  },
  process: {
    titleStart: "Our",
    titleHighlight: "Process",
    subtitle:
      "We follow a proven methodology to ensure your project is delivered on time, within budget, and exceeds your expectations.",
    steps: [
      {
        step: "01",
        title: "Discovery",
        description:
          "We start by understanding your business, goals, and challenges through detailed consultation.",
      },
      {
        step: "02",
        title: "Strategy",
        description: "We develop a comprehensive strategy and roadmap tailored to your specific needs.",
      },
      {
        step: "03",
        title: "Design",
        description: "Our team creates innovative designs and prototypes that bring your vision to life.",
      },
      {
        step: "04",
        title: "Development",
        description: "We build your solution using cutting-edge technologies and best practices.",
      },
      {
        step: "05",
        title: "Launch",
        description: "We deploy your solution and provide ongoing support to ensure success.",
      },
    ],
  },
  whyChooseUs: {
    titleStart: "Why Choose",
    titleHighlight: "Somsuite Technology?",
    reasons: [
      {
        title: "Expert Team",
        description:
          "Our skilled professionals bring years of experience and cutting-edge expertise to every project.",
      },
      {
        title: "Proven Results",
        description:
          "We have a track record of delivering successful projects that drive real business value.",
      },
      {
        title: "Ongoing support",
        description:
          "Support and maintenance during the hours published on the contact page, or the window written into your agreement.",
      },
    ],
  },
  ctaCard: {
    title: "Ready to Get Started?",
    description: "Let's discuss your project and how we can help bring your vision to life.",
    primaryButtonLabel: "Start Your Project",
    primaryButtonHref: "/contact",
    secondaryButtonLabel: "View Our Portfolio",
    secondaryButtonHref: "/projects",
  },
};

export type ServicesContent = typeof servicesContent;
export default servicesContent;
