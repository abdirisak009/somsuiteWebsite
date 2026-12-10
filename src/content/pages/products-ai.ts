const productsAiContent = {
  hero: {
    badge: "Intelligent Solutions",
    titleStart: "AI & Automation",
    titleHighlight: "Tools",
    subtitle:
      "Harness the power of artificial intelligence and automation to transform your business operations.",
    ctaLabel: "Explore AI Solutions",
    ctaHref: "/contact",
  },
  solutions: {
    titleStart: "AI",
    titleHighlight: "Solutions",
    subtitle: "Advanced AI tools tailored to your business needs",
    items: [
      {
        title: "AI Analytics & Insights",
        description: "Transform data into actionable insights using advanced AI algorithms",
        features: ["Predictive Analytics", "Pattern Recognition", "Real-time Insights", "Custom ML Models"],
      },
      {
        title: "Chatbots & Virtual Assistants",
        description: "Intelligent conversational AI for customer service and support",
        features: ["Always-on assistant", "Multi-language Support", "Context-aware Responses", "CRM Integration"],
      },
      {
        title: "Process Automation",
        description: "Automate repetitive tasks and streamline business workflows",
        features: ["RPA Solutions", "Document Processing", "Email Automation", "Workflow Optimization"],
      },
      {
        title: "Computer Vision",
        description: "Image and video analysis for quality control and monitoring",
        features: ["Object Detection", "Facial Recognition", "OCR Technology", "Quality Inspection"],
      },
    ],
  },
  useCases: {
    titleStart: "Industry",
    titleHighlight: "Applications",
    subtitle: "Real-world AI implementations across sectors",
    items: [
      {
        industry: "Healthcare",
        application: "Patient diagnosis assistance and medical image analysis",
        impact: "40% faster diagnosis",
      },
      {
        industry: "Finance",
        application: "Fraud detection and risk assessment automation",
        impact: "99% accuracy rate",
      },
      {
        industry: "Retail",
        application: "Customer behavior prediction and inventory optimization",
        impact: "30% sales increase",
      },
      {
        industry: "Manufacturing",
        application: "Quality control and predictive maintenance",
        impact: "50% less downtime",
      },
    ],
  },
  benefits: {
    titleStart: "Why Choose",
    titleHighlight: "AI?",
    items: [
      {
        title: "Increased Efficiency",
        description: "Automate tasks and reduce operational costs by up to 60%",
      },
      {
        title: "Faster Decisions",
        description: "Real-time AI insights for quick and informed decision making",
      },
      {
        title: "Competitive Edge",
        description: "Stay ahead with cutting-edge AI technology",
      },
    ],
  },
  cta: {
    titleStart: "Ready to Embrace",
    titleHighlight: "AI?",
    description: "Let's discuss how AI can revolutionize your business",
    buttonLabel: "Schedule AI Consultation",
    buttonHref: "/contact",
  },
};

export type ProductsAiContent = typeof productsAiContent;
export default productsAiContent;
