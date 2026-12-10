const footerContent = {
  brand: {
    logoImage: "/logo-light.png",
    logoAlt: "Somsuite Technology Solutions LLC",
    description:
      "Somsuite Technology Solutions LLC empowers businesses with cloud, security, networking, managed IT, and AsuiteERP—strategy through support during published business hours.",
  },
  socialLinks: [
    { label: "LinkedIn", url: "https://www.linkedin.com/company/somsuite-technology" },
  ],
  quickLinksHeading: "Quick Links",
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
    { label: "AsuiteERP", href: "/products/flowerp" },
  ],
  contact: {
    heading: "Contact",
    emailLabel: "Email",
    email: "info@somsuite.tech",
    phoneLabel: "Phone",
    phone: "+1 (678) 213-7570",
    phoneHref: "tel:+16782137570",
    officeLabel: "Office",
    officeAddress: "3711 N Decatur Rd, Suite 107, Unit 1, Decatur, GA 30032",
    hoursLabel: "Hours",
    hours: "Mon–Fri 8AM–6PM · Sat 9AM–2PM",
  },
  copyrightText: "Somsuite Technology Solutions LLC. All rights reserved.",
  bottomLinks: [
    { label: "Get in touch", href: "/contact" },
    { label: "Request service", href: "/request" },
  ],
};

export type FooterContent = typeof footerContent;
export default footerContent;
