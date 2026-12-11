const projectsContent = {
  hero: {
    badge: "Portfolio",
    titleStart: "Platforms",
    titleHighlight: "we've shipped.",
    subtitle:
      "From enterprise ERP to learning platforms and consulting portals — real products serving real organizations across the region.",
    /** Shown after the number of projects, e.g. "8 projects". */
    countLabel: "projects",
  },
  /** The projects themselves are managed in Dashboard → Projects. */
  viewProjectLabel: "View project",
  visitWebsiteLabel: "Visit website",
  filterAllLabel: "All",
  emptyText: "No projects in this category yet.",
  /** Labels on each project's own page. */
  projectPage: {
    backLabel: "All projects",
    visitLabel: "Visit",
    openLabel: "Open",
    highlightsHeading: "Highlights",
    clientLabel: "Client",
    yearLabel: "Year",
    locationLabel: "Location",
    categoryLabel: "Category",
    typeLabel: "Type",
  },
  cta: {
    title: "Ready to build yours?",
    subtitle:
      "Let's turn your idea into a production-grade platform — designed, built and supported by senior teams.",
    primaryButtonText: "Start Your Project",
    primaryButtonHref: "/contact",
    secondaryButtonText: "Explore Services",
    secondaryButtonHref: "/services",
  },
};

export type ProjectsContent = typeof projectsContent;
export default projectsContent;
