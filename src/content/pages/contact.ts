const contactContent = {
  hero: {
    titleStart: "Get In ",
    titleHighlight: "Touch",
    titleEnd: "",
    subtitle:
      "Ready to transform your business with cutting-edge technology? Let's discuss your project and bring your vision to life.",
    requestNoteStart: "For a request tied to a specific portfolio project, use ",
    requestLinkText: "Request a service",
    requestLinkHref: "/request",
    requestNoteEnd: ".",
  },
  contactCards: [
    {
      title: "Email Us",
      content: "info@somsuite.tech",
      description: "Send us an email anytime!",
    },
    {
      title: "Call Us",
      content: "+1 (678) 213-7570",
      description: "Office phone",
    },
    {
      title: "Visit Us",
      content: "3711 N Decatur Rd, Suite 107, Unit 1, Decatur, GA 30032",
      description: "Office location",
    },
    {
      title: "Working Hours",
      content: "Mon - Fri: 8AM - 6PM",
      description: "Saturday: 9AM - 2PM",
    },
  ],
  form: {
    title: "Send Us a Message",
    nameLabel: "Full Name *",
    namePlaceholder: "Your full name",
    emailLabel: "Email Address *",
    emailPlaceholder: "your.email@example.com",
    phoneLabel: "Phone",
    phonePlaceholder: "Optional",
    companyLabel: "Company",
    companyPlaceholder: "Your company name",
    subjectLabel: "Subject *",
    subjectPlaceholder: "Project inquiry",
    messageLabel: "Message *",
    messagePlaceholder: "Tell us about your project, goals, and how we can help...",
    submitButtonText: "Send Message",
    submittingText: "Sending...",
    successTitle: "Message sent",
    successDescription: "Thank you for contacting us. We reply during published business hours.",
    errorTitle: "Could not send",
    errorFallbackDescription: "Something went wrong. Please try again or email us directly.",
  },
  servicesCard: {
    title: "Our Services",
    services: [
      "Company Branding",
      "Web Design & Development",
      "Software Development",
      "Mobile App Development",
      "IT Consultancy",
    ],
  },
  responseTime: {
    title: "Response Time",
    items: [
      { title: "Initial Response", description: "During published business hours" },
      { title: "Detailed Proposal", description: "Timing confirmed in writing" },
      { title: "Project Kickoff", description: "Set in the agreement" },
    ],
  },
  faq: {
    title: "Quick FAQ",
    items: [
      {
        question: "Do you offer free consultations?",
        answerText: "Yes, we offer free initial consultations to understand your needs.",
      },
      {
        question: "What's your typical project timeline?",
        answerText: "Timelines vary by project scope, typically 2-12 weeks.",
      },
      {
        question: "Do you provide ongoing support?",
        answerText: "Yes, we offer maintenance and support packages.",
      },
    ],
  },
  cta: {
    titleStart: "Let's Build the ",
    titleHighlight: "Future Together",
    titleEnd: "",
    subtitle:
      "Ready to transform your business with innovative technology solutions? Contact us today and let's start building your success story.",
    emailButtonText: "Email Us Directly",
    emailButtonHref: "mailto:info@somsuite.tech",
    phoneButtonText: "Call Now",
    phoneButtonHref: "tel:+16782137570",
  },
};

export type ContactContent = typeof contactContent;
export default contactContent;
