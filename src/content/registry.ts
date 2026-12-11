/**
 * Every editable section of the public website.
 *
 * `key` is the storage key on the backend (`/site-content/<key>`) and the key a
 * view passes to `usePageContent`. `defaults` is the built-in copy, which also
 * defines the shape the dashboard editor renders.
 */
import site from "./pages/site";
import chat from "./pages/chat";
import header from "./pages/header";
import footer from "./pages/footer";
import home from "./pages/home";
import about from "./pages/about";
import aboutCompany from "./pages/about-company";
import aboutMission from "./pages/about-mission";
import aboutTeam from "./pages/about-team";
import aboutCareers from "./pages/about-careers";
import services from "./pages/services";
import servicesCloud from "./pages/services-cloud";
import servicesIntegration from "./pages/services-integration";
import servicesManaged from "./pages/services-managed";
import servicesNetworking from "./pages/services-networking";
import servicesSecurity from "./pages/services-security";
import solutions from "./pages/solutions";
import productsAi from "./pages/products-ai";
import productsCustom from "./pages/products-custom";
import productsHardware from "./pages/products-hardware";
import productsSoftware from "./pages/products-software";
import productsFlowerp from "./pages/products-flowerp";
import industries from "./pages/industries";
import projects from "./pages/projects";
import blog from "./pages/blog";
import partners from "./pages/partners";
import clients from "./pages/clients";
import contact from "./pages/contact";
import serviceRequest from "./pages/service-request";
import smsNotifications from "./pages/sms-notifications";
import smsNotificationsEnable from "./pages/sms-notifications-enable";

export type SitePageEntry = {
  key: string;
  label: string;
  group: string;
  /** Public URL to preview, if the entry is a page. */
  path?: string;
  /** Page that shows this block, when it has no page of its own (default "/"). */
  previewPath?: string;
  defaults: Record<string, unknown>;
};

export const SITE_PAGES: SitePageEntry[] = [
  { key: "site", label: "Browser title, icon & 404 page", group: "Site-wide", previewPath: "/page-not-found", defaults: site },
  { key: "header", label: "Logo & menu", group: "Site-wide", defaults: header },
  { key: "footer", label: "Footer", group: "Site-wide", defaults: footer },
  { key: "chat", label: "Support chat", group: "Site-wide", defaults: chat },
  { key: "home", label: "Home", group: "Main pages", path: "/", defaults: home },
  { key: "about", label: "About", group: "Main pages", path: "/about", defaults: about },
  { key: "services", label: "Services", group: "Main pages", path: "/services", defaults: services },
  { key: "solutions", label: "Solutions", group: "Main pages", path: "/products", defaults: solutions },
  { key: "industries", label: "Industries", group: "Main pages", path: "/industries", defaults: industries },
  { key: "projects", label: "Portfolio", group: "Main pages", path: "/projects", defaults: projects },
  { key: "blog", label: "Blog", group: "Main pages", path: "/blog", defaults: blog },
  { key: "partners", label: "Partners", group: "Main pages", path: "/partners", defaults: partners },
  { key: "clients", label: "Clients", group: "Main pages", path: "/clients", defaults: clients },
  { key: "contact", label: "Contact", group: "Main pages", path: "/contact", defaults: contact },
  { key: "service-request", label: "Service request", group: "Main pages", path: "/request", defaults: serviceRequest },
  { key: "about-company", label: "Company", group: "About", path: "/about/company", defaults: aboutCompany },
  { key: "about-mission", label: "Mission", group: "About", path: "/about/mission", defaults: aboutMission },
  { key: "about-team", label: "Team", group: "About", path: "/about/team", defaults: aboutTeam },
  { key: "about-careers", label: "Careers", group: "About", path: "/about/careers", defaults: aboutCareers },
  { key: "services-cloud", label: "Cloud", group: "Services", path: "/services/cloud", defaults: servicesCloud },
  { key: "services-integration", label: "Integration", group: "Services", path: "/services/integration", defaults: servicesIntegration },
  { key: "services-managed", label: "Managed services", group: "Services", path: "/services/managed", defaults: servicesManaged },
  { key: "services-networking", label: "Networking", group: "Services", path: "/services/networking", defaults: servicesNetworking },
  { key: "services-security", label: "Security", group: "Services", path: "/services/security", defaults: servicesSecurity },
  { key: "products-flowerp", label: "FlowERP", group: "Solutions", path: "/products/flowerp", defaults: productsFlowerp },
  { key: "products-ai", label: "AI", group: "Solutions", path: "/products/ai", defaults: productsAi },
  { key: "products-custom", label: "Custom", group: "Solutions", path: "/products/custom", defaults: productsCustom },
  { key: "products-hardware", label: "Hardware", group: "Solutions", path: "/products/hardware", defaults: productsHardware },
  { key: "products-software", label: "Software", group: "Solutions", path: "/products/software", defaults: productsSoftware },
  { key: "sms-notifications", label: "SMS notifications", group: "Other", path: "/sms-notifications", defaults: smsNotifications },
  { key: "sms-notifications-enable", label: "SMS notifications (enable)", group: "Other", path: "/sms-notifications-enable", defaults: smsNotificationsEnable },
];

export function getSitePage(key: string): SitePageEntry | undefined {
  return SITE_PAGES.find((p) => p.key === key);
}
