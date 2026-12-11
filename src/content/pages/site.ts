const siteContent = {
  /** Shown on the browser tab and in search results. */
  browserTitle: "Somsuite Technology",
  searchDescription: "Empowering businesses through innovative technology solutions",
  browserIconImage: "/fave-icon.jpg",
  notFoundPage: {
    title: "Page not found",
    text: "The page you are looking for has moved or no longer exists.",
    buttonLabel: "Back to home",
    buttonHref: "/",
  },
};

export type SiteContent = typeof siteContent;
export default siteContent;
