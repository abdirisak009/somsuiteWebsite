const headerContent = {
  logoImage: "/light.png",
  logoDarkImage: "/logo-light.png",
  logoAlt: "Somsuite Technology Solutions LLC",
  logoLinkHref: "/",
  logoLinkLabel: "Somsuite home",
  primaryLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Solutions", href: "/products" },
  ],
  companyMenu: {
    label: "Company",
    items: [
      { label: "Industries", href: "/industries", description: "Sectors we serve" },
      { label: "Portfolio", href: "/projects", description: "Platforms we've shipped" },
      { label: "Blog", href: "/blog", description: "Insights & news" },
    ],
  },
  trailingLinks: [{ label: "Contact us", href: "/contact" }],
  ctaButton: {
    label: "Get Started",
    href: "/contact",
  },
};

export type HeaderContent = typeof headerContent;
export default headerContent;
