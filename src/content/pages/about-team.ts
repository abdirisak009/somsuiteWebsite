const aboutTeamContent = {
  hero: {
    titleStart: "Meet Our",
    titleHighlight: "Team",
    subtitle: "People behind the work, named only when the bios are confirmed",
  },
  profiles: {
    title: "Named team profiles",
    description:
      "Somsuite publishes a person's name, role, and any certification only after they are confirmed as current. This page does not list individual staff until that information is ready.",
    contactEmail: "info@somsuite.tech",
    careersTextStart: "Open roles, if any, are listed on the",
    careersLinkLabel: "careers page",
    careersLinkHref: "/about/careers",
    careersTextEnd: ".",
  },
  culture: {
    titleStart: "Our",
    titleHighlight: "Culture",
    subtitle: "Building a workplace where innovation thrives and people grow",
    items: [
      {
        title: "Innovation First",
        description:
          "We encourage creative thinking and embrace new technologies to deliver cutting-edge solutions.",
      },
      {
        title: "Continuous Learning",
        description:
          "Professional development is encouraged. A certification is mentioned only when it is current and held by the person doing the work.",
      },
      {
        title: "Work-Life Balance",
        description:
          "We believe in maintaining a healthy balance between professional excellence and personal well-being.",
      },
      {
        title: "Collaboration",
        description:
          "Teamwork drives our success. We foster an environment of mutual support and shared goals.",
      },
      {
        title: "Client Focus",
        description:
          "Our clients' success is our success. We go above and beyond to deliver exceptional value.",
      },
      {
        title: "Diversity & Inclusion",
        description:
          "We celebrate diverse perspectives and create an inclusive environment for all team members.",
      },
    ],
  },
};

export type AboutTeamContent = typeof aboutTeamContent;
export default aboutTeamContent;
