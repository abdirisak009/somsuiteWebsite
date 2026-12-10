const productsCustomContent = {
  hero: {
    badge: "Tailored Solutions",
    titleStart: "Custom",
    titleHighlight: "Applications",
    subtitle:
      "Bespoke software solutions designed specifically for your business needs. From web apps to mobile platforms.",
    ctaLabel: "Start Your Project",
    ctaHref: "/contact",
  },
  services: {
    titleStart: "Development",
    titleHighlight: "Services",
    subtitle: "Full-stack development services for all platforms",
    items: [
      {
        title: "Web Applications",
        description: "Custom web platforms built with modern frameworks and technologies",
        features: ["Responsive Design", "Cloud-Native Architecture", "API Integration", "Admin Dashboards"],
      },
      {
        title: "Mobile Apps",
        description: "Native and cross-platform mobile applications for iOS and Android",
        features: ["Native Development", "React Native", "Flutter Apps", "App Store Deployment"],
      },
      {
        title: "Enterprise Software",
        description: "Large-scale business applications tailored to your workflows",
        features: ["CRM Systems", "ERP Solutions", "Workflow Automation", "Data Analytics"],
      },
      {
        title: "API Development",
        description: "Robust APIs and microservices for system integration",
        features: ["RESTful APIs", "GraphQL", "Real-time Services", "Third-party Integration"],
      },
    ],
  },
  process: {
    titleStart: "Our",
    titleHighlight: "Process",
    subtitle: "Proven methodology for successful project delivery",
    steps: [
      {
        number: "01",
        title: "Discovery & Planning",
        description: "Understanding your requirements and defining project scope",
      },
      {
        number: "02",
        title: "Design & Prototyping",
        description: "Creating wireframes and interactive prototypes for approval",
      },
      {
        number: "03",
        title: "Development",
        description: "Agile development with regular updates and testing",
      },
      {
        number: "04",
        title: "Deployment & Support",
        description: "Launch and ongoing maintenance with dedicated support",
      },
    ],
  },
  technologies: {
    titleStart: "Technology",
    titleHighlight: "Stack",
    subtitle: "Modern tools and frameworks we use",
    items: [
      "React",
      "Node.js",
      "Python",
      "Flutter",
      "React Native",
      "PostgreSQL",
      "MongoDB",
      "AWS",
      "Azure",
      "Docker",
      "Kubernetes",
      "TypeScript",
    ],
  },
  cta: {
    titleStart: "Let's Build Something",
    titleHighlight: "Amazing",
    description: "Turn your vision into reality with our custom development services",
    buttonLabel: "Discuss Your Project",
    buttonHref: "/contact",
  },
};

export type ProductsCustomContent = typeof productsCustomContent;
export default productsCustomContent;
