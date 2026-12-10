const industriesContent = {
  hero: {
    badge: "Industries",
    title: "Experience supporting regulated and growing sectors.",
    subtitle: "Compliance, performance and outcomes tailored to the realities of your industry.",
  },
  industries: [
    {
      name: "Healthcare",
      description:
        "Software for healthcare workflows, designed with applicable privacy requirements in mind. This is not a HIPAA certification.",
    },
    {
      name: "Education",
      description: "LMS, student information systems and digital classrooms.",
    },
    {
      name: "Logistics",
      description: "TMS, fleet, last-mile and warehouse optimization.",
    },
    {
      name: "Retail",
      description: "Omnichannel commerce, POS and inventory intelligence.",
    },
    {
      name: "Government",
      description:
        "Citizen-service and portal work. This is not a claim of government approval or FedRAMP authorization.",
    },
    {
      name: "Finance",
      description: "Core banking modernization, payments and fraud analytics.",
    },
    {
      name: "Construction",
      description: "Project management, BIM workflows and field operations.",
    },
  ],
  cta: {
    title: "Don't see your industry?",
    subtitle:
      "We tailor solutions to any sector. Tell us about your business and we'll show you what's possible.",
    primaryButtonText: "Talk to Us",
    primaryButtonHref: "/contact",
    secondaryButtonText: "Explore Services",
    secondaryButtonHref: "/services",
  },
};

export type IndustriesContent = typeof industriesContent;
export default industriesContent;
