const serviceRequestContent = {
  hero: {
    titleStart: "Request a ",
    titleHighlight: "Service",
    titleEnd: "",
    subtitle:
      "Tell us which product or engagement you are interested in and what you need. Your request appears in our team dashboard, same as internal entries.",
    contactPromptStart: "Prefer a general message? Use",
    contactLinkLabel: "Contact us",
    contactLinkHref: "/contact",
    contactPromptEnd: ".",
  },
  states: {
    loadingProjectsText: "Loading projects…",
    noProjectsTextStart: "No projects are published yet. Please use",
    noProjectsLinkLabel: "Contact us",
    noProjectsLinkHref: "/contact",
    noProjectsTextEnd: "or ask your administrator to add portfolio projects.",
  },
  form: {
    projectLabel: "Related project *",
    projectPlaceholder: "Select a project",
    nameLabel: "Your name *",
    namePlaceholder: "Full name",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    phoneLabel: "Phone",
    phonePlaceholder: "Optional",
    companyLabel: "Company",
    companyPlaceholder: "Optional",
    serviceTypeLabel: "Service type *",
    serviceOptionLabels: [
      "Consulting",
      "DevOps / Hosting",
      "Development",
      "Support",
      "Design",
      "Other",
    ],
    descriptionLabel: "Describe your request *",
    descriptionPlaceholder: "Goals, timeline, budget, or questions…",
    submitButtonLabel: "Submit request",
    submittingButtonLabel: "Sending…",
  },
  messages: {
    successTitle: "Request submitted",
    successDescription: "We will get back to you soon.",
    errorFallbackText: "Submission failed",
    validationErrorText: "Please enter your name and select a project.",
  },
};

export type ServiceRequestContent = typeof serviceRequestContent;
export default serviceRequestContent;
