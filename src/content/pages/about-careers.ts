const aboutCareersContent = {
  hero: {
    titleStart: "Join Our",
    titleHighlight: "Team",
    subtitle: "Build your career with a company that values innovation, growth, and excellence",
  },
  benefits: {
    titleStart: "Why Work at",
    titleHighlight: "Somsuite Technology",
    subtitle: "Join a team that is shaping the future of technology services",
    items: [
      { title: "Competitive Salary", description: "Industry-leading compensation packages" },
      { title: "Health Insurance", description: "Comprehensive health coverage for you and family" },
      {
        title: "Professional Development",
        description: "Certifications, training, and conference attendance",
      },
      { title: "Flexible Schedule", description: "Work-life balance with flexible working hours" },
      { title: "Career Growth", description: "Clear advancement paths and mentorship programs" },
      { title: "Modern Tools", description: "Latest technology and equipment to do your best work" },
    ],
  },
  openPositions: {
    titleStart: "Open",
    titleHighlight: "Positions",
    subtitle: "Find your perfect role in our growing team",
    applyButtonLabel: "Apply Now",
    applyButtonHref: "/contact",
    jobs: [
      {
        title: "Senior Network Engineer",
        department: "Infrastructure",
        location: "Atlanta, GA",
        type: "Full-time",
        description:
          "Design and implement enterprise network solutions for our clients. Requires 5+ years of experience with Cisco and network security.",
      },
      {
        title: "Cloud Solutions Architect",
        department: "Cloud Services",
        location: "Atlanta, GA",
        type: "Full-time",
        description:
          "Lead cloud migration projects and design scalable cloud architectures. Azure/AWS certifications required.",
      },
      {
        title: "Cybersecurity Specialist",
        department: "Security",
        location: "Atlanta, GA",
        type: "Full-time",
        description:
          "Protect client systems and data through advanced security measures. CISSP or equivalent certification preferred.",
      },
      {
        title: "IT Support Specialist",
        department: "Support Services",
        location: "Atlanta, GA",
        type: "Full-time",
        description:
          "Provide technical support to clients and ensure smooth operations. Strong communication skills essential.",
      },
    ],
  },
  process: {
    titleStart: "Application",
    titleHighlight: "Process",
    subtitle: "Simple and transparent hiring process",
    steps: [
      {
        step: "1",
        title: "Apply",
        description: "Submit your application and resume through our contact form",
      },
      {
        step: "2",
        title: "Review",
        description: "Our team reviews your qualifications and experience",
      },
      {
        step: "3",
        title: "Interview",
        description: "Meet with our team to discuss the role and your fit",
      },
      {
        step: "4",
        title: "Offer",
        description: "Receive an offer and join the Somsuite Technology family",
      },
    ],
  },
  cta: {
    title: "Ready to Start Your Journey?",
    subtitle: "Send your resume and let us know which position interests you",
    buttonLabel: "Apply Today",
    buttonHref: "/contact",
  },
};

export type AboutCareersContent = typeof aboutCareersContent;
export default aboutCareersContent;
