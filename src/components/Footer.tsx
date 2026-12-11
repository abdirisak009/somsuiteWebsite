"use client";

import Link from "next/link";
import Image from "next/image";
import { isUploaded } from "@/components/BrandLogo";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  ArrowRight,
  Clock,
  type LucideIcon,
} from "lucide-react";
import { Fragment } from "react";
import { usePageContent } from "@/components/SiteContentProvider";
import footerContent from "@/content/pages/footer";

const socialIcons: LucideIcon[] = [Linkedin];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const c = usePageContent("footer", footerContent);
  const logoSrc = c.brand.logoImage || footerContent.brand.logoImage;

  return (
    <footer className="site-footer site-footer--dark relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#78d655]/25"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Image
              src={logoSrc}
              alt={c.brand.logoAlt}
              unoptimized={isUploaded(logoSrc)}
              width={220}
              height={61}
              className="mb-5 h-12 w-auto max-w-[220px] object-contain object-left sm:h-14"
            />
            <p className="mb-6 max-w-md text-sm leading-relaxed text-white/70">
              {c.brand.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {c.socialLinks.map((social, i) => {
                const Icon = socialIcons[i % socialIcons.length];
                return (
                  <a
                    key={`${social.url}-${i}`}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label={social.label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h3 className="footer-heading">{c.quickLinksHeading}</h3>
            <ul className="space-y-2.5">
              {c.quickLinks.map((link, i) => (
                <li key={`${link.href}-${i}`}>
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
            <h3 className="footer-heading">{c.contact.heading}</h3>
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${c.contact.email}`} className="footer-contact-row group">
                  <span className="footer-contact-icon">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/45">
                      {c.contact.emailLabel}
                    </span>
                    <span className="text-sm text-white/80 transition-colors group-hover:text-white">
                      {c.contact.email}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <div className="footer-contact-row">
                  <span className="footer-contact-icon">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/45">
                      {c.contact.phoneLabel}
                    </span>
                    <a
                      href={c.contact.phoneHref}
                      className="block text-sm text-white/80 transition-colors hover:text-white"
                    >
                      {c.contact.phone}
                    </a>
                  </span>
                </div>
              </li>
              <li>
                <div className="footer-contact-row">
                  <span className="footer-contact-icon">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/45">
                      {c.contact.officeLabel}
                    </span>
                    <span className="text-sm text-white/80">
                      {c.contact.officeAddress}
                    </span>
                  </span>
                </div>
              </li>
              <li>
                <div className="footer-contact-row">
                  <span className="footer-contact-icon">
                    <Clock className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/45">
                      {c.contact.hoursLabel}
                    </span>
                    <span className="text-sm text-white/80">
                      {c.contact.hours}
                    </span>
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-center text-xs text-white/45 sm:text-left">
            © {currentYear} {c.copyrightText}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            {c.bottomLinks.map((link, i) => (
              <Fragment key={`${link.href}-${i}`}>
                {i > 0 ? (
                  <span className="text-white/20" aria-hidden>
                    ·
                  </span>
                ) : null}
                <Link href={link.href} className="text-white/55 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
