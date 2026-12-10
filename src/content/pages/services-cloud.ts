const servicesCloudContent = {
  hero: {
    titleStart: "Cloud",
    titleHighlight: "Computing",
    subtitle:
      "Scalable cloud solutions that empower your business to grow without limits. Access your data anytime, anywhere.",
    ctaLabel: "Explore Cloud Solutions",
    ctaHref: "/contact",
  },
  solutions: {
    titleStart: "Cloud",
    titleHighlight: "Solutions",
    subtitle: "Comprehensive cloud services for modern businesses",
    items: [
      {
        title: "Cloud Migration",
        description:
          "Seamlessly move your applications and data to the cloud with zero downtime and minimal disruption.",
      },
      {
        title: "Cloud Storage",
        description: "Secure, scalable storage solutions that grow with your business needs.",
      },
      {
        title: "Cloud Security",
        description: "Enterprise-grade security measures to protect your data in the cloud.",
      },
      {
        title: "Cloud Optimization",
        description: "Maximize performance and minimize costs with our cloud optimization services.",
      },
    ],
  },
  platforms: {
    title: "Cloud Platforms We Support",
    items: [
      "Microsoft Azure - Complete cloud platform",
      "Amazon Web Services (AWS) - Industry leader",
      "Google Cloud Platform - Innovation focused",
      "Hybrid Cloud Solutions - Best of both worlds",
    ],
  },
  benefits: {
    titleStart: "Benefits of",
    titleHighlight: "Cloud Computing",
    items: [
      { title: "Scalability", description: "Scale resources up or down based on demand" },
      { title: "Cost Savings", description: "Pay only for what you use, no large upfront investments" },
      { title: "Accessibility", description: "Access your data from anywhere, on any device" },
      {
        title: "Reliability",
        description:
          "Backups and disaster-recovery options. Any uptime target is defined in the hosting agreement, not published here as a guarantee.",
      },
      {
        title: "Security",
        description: "Security controls and compliance support appropriate to the client's environment",
      },
      { title: "Innovation", description: "Access to latest technologies and updates" },
    ],
  },
  cta: {
    title: "Ready to Move to the Cloud?",
    subtitle: "Start your cloud journey with expert guidance",
    buttonLabel: "Get Cloud Consultation",
    buttonHref: "/contact",
  },
};

export type ServicesCloudContent = typeof servicesCloudContent;
export default servicesCloudContent;
