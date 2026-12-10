const clientsContent = {
  hero: {
    badge: "Client work",
    titleStart: "Our ",
    titleHighlight: "Clients",
    titleEnd: "",
    subtitle:
      "Organizations we work with are named only when they agree. We do not publish unverified counts or results.",
  },
  stats: [
    { value: "On request", label: "Client count" },
    { value: "Documented", label: "Performance figures" },
    { value: "Georgia", label: "Company" },
    { value: "With consent", label: "References" },
  ],
  testimonialsSection: {
    titleStart: "Client ",
    titleHighlight: "Testimonials",
    titleEnd: "",
    subtitle: "What we will and will not publish",
  },
  testimonials: [
    {
      name: "Available on request",
      role: "Reference",
      company: "Named only with the client's permission",
      quote:
        "Somsuite does not publish customer quotes, star ratings, or performance figures that have not been substantiated and approved by the client.",
      rating: 0,
    },
  ],
  caseStudiesSection: {
    titleStart: "Success ",
    titleHighlight: "Stories",
    titleEnd: "",
    subtitle: "Outcomes we can stand behind",
    resultsLabel: "Results",
  },
  caseStudies: [
    {
      industry: "Engagements",
      title: "Project outcomes",
      client: "Client names are shared only with permission",
      resultsText:
        "We do not publish uptime percentages, cost-savings figures, or other performance numbers unless they can be explained and substantiated.",
    },
  ],
  cta: {
    titleStart: "Ready to Join Our ",
    titleHighlight: "Success Stories?",
    titleEnd: "",
    subtitle: "Partner with us to transform your business with cutting-edge IT solutions",
    buttonText: "Start Your Journey",
    buttonHref: "/contact",
  },
};

export type ClientsContent = typeof clientsContent;
export default clientsContent;
