const aboutCompanyContent = {
  hero: {
    titleStart: "Company",
    titleHighlight: "Overview",
    subtitle: "Leading the way in innovative technology solutions since day one",
  },
  story: {
    titleStart: "Our",
    titleHighlight: "Story",
    paragraphs: [
      "Somsuite Technology was founded with a clear vision: to make enterprise-level technology solutions accessible to businesses of all sizes. We started as a small team of passionate IT professionals who believed that exceptional technology services should not come with prohibitive price tags.",
      "Over the years, we have grown into a trusted technology partner for over 25 businesses across various industries. Our journey has been marked by continuous innovation, unwavering commitment to quality, and a deep understanding of our clients' needs.",
      "Today, we stand as authorized partners of industry leaders like Microsoft, Dell, and Cisco, bringing world-class solutions to our clients while maintaining the personalized service that has been our hallmark since the beginning.",
    ],
    highlights: [
      { title: "Excellence", description: "Committed to delivering the highest quality" },
      { title: "Innovation", description: "Staying ahead with cutting-edge solutions" },
      { title: "Partnership", description: "Building lasting relationships with clients" },
      { title: "Expertise", description: "Deep technical knowledge and experience" },
    ],
  },
  whatWeDo: {
    titleStart: "What We",
    titleHighlight: "Do",
    subtitle: "Comprehensive technology solutions for modern businesses",
    services: [
      {
        title: "IT Management",
        description:
          "Complete oversight of your technology infrastructure, ensuring optimal performance and reliability around the clock.",
      },
      {
        title: "IT Operations",
        description:
          "Day-to-day management of systems, networks, and applications to keep your business running smoothly.",
      },
      {
        title: "Professional Services",
        description:
          "Expert consulting, implementation, and support services tailored to your specific business requirements.",
      },
      {
        title: "Cloud Solutions",
        description:
          "Migration, management, and optimization of cloud infrastructure for enhanced scalability and efficiency.",
      },
      {
        title: "Security Services",
        description:
          "Comprehensive cybersecurity solutions to protect your data, systems, and operations from threats.",
      },
      {
        title: "System Integration",
        description:
          "Seamless integration of diverse systems and platforms for improved workflow and productivity.",
      },
    ],
  },
  cta: {
    title: "Ready to Work Together?",
    subtitle: "Let us help you achieve your technology goals",
    buttonLabel: "Contact Us Today",
    buttonHref: "/contact",
  },
};

export type AboutCompanyContent = typeof aboutCompanyContent;
export default aboutCompanyContent;
