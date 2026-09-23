"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  ArrowRight,
  Clock,
} from "lucide-react";
const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
  { label: "AsuiteERP", href: "/products/flowerp" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer relative border-t border-[#78d655]/15 bg-[#1a2820] light:border-border light:bg-background-secondary">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#78d655]/50 to-transparent"
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <BrandLogo
              width={220}
              height={64}
              className="mb-5 h-12 w-auto max-w-[220px] object-contain object-left sm:h-14"
            />
            <p className="mb-6 max-w-md text-sm leading-relaxed text-white/55 light:text-foreground-muted">
              Somsuite Technology Solutions LLC empowers businesses with cloud, security,
              networking, managed IT, and AsuiteERP—strategy through support during published business hours.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://www.linkedin.com/company/somsuite-technology"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-link group inline-flex items-center gap-1.5">
                    <span>{link.label}</span>
                    <ArrowRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="footer-heading">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:info@somsuite.tech" className="footer-contact-row group">
                  <span className="footer-contact-icon">
                    <Mail className="h-4 w-4 text-[#78d655]" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/35 light:text-foreground-muted">
                      Email
                    </span>
                    <span className="text-sm text-white/75 light:text-foreground transition-colors group-hover:text-[#a8ef85]">
                      info@somsuite.tech
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <div className="footer-contact-row">
                  <span className="footer-contact-icon">
                    <Phone className="h-4 w-4 text-[#78d655]" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/35 light:text-foreground-muted">
                      Phone
                    </span>
                    <a
                      href="tel:+16784961792"
                      className="block text-sm text-white/75 light:text-foreground transition-colors hover:text-[#a8ef85]"
                    >
                      +1 (678) 496-1792
                    </a>
                    <a
                      href="tel:+14049386586"
                      className="block text-sm text-white/75 light:text-foreground transition-colors hover:text-[#a8ef85]"
                    >
                      +1 (404) 938-6586
                    </a>
                  </span>
                </div>
              </li>
              <li>
                <div className="footer-contact-row">
                  <span className="footer-contact-icon">
                    <MapPin className="h-4 w-4 text-[#78d655]" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/35 light:text-foreground-muted">
                      Office
                    </span>
                    <span className="text-sm text-white/75 light:text-foreground">
                      4847 Memorial Dr, Unit C, GA 30032
                    </span>
                  </span>
                </div>
              </li>
              <li>
                <div className="footer-contact-row">
                  <span className="footer-contact-icon">
                    <Clock className="h-4 w-4 text-[#78d655]" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/35 light:text-foreground-muted">
                      Hours
                    </span>
                    <span className="text-sm text-white/75 light:text-foreground">
                      Mon–Fri 8AM–6PM · Sat 9AM–2PM
                    </span>
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row light:border-border">
          <p className="text-center text-xs text-white/40 sm:text-left light:text-foreground-muted">
            © {currentYear} Somsuite Technology Solutions LLC. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <Link href="/contact" className="text-white/45 light:text-foreground-muted transition-colors hover:text-[#78d655]">
              Get in touch
            </Link>
            <span className="text-white/20 light:text-foreground-muted" aria-hidden>
              ·
            </span>
            <Link href="/request" className="text-white/45 light:text-foreground-muted transition-colors hover:text-[#78d655]">
              Request service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
