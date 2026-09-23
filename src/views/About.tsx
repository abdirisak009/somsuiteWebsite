"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Target,
  Eye,
  Award,
  Handshake,
  Lightbulb,
  Heart,
  ArrowRight,
} from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "Senior craft in every line of code, design and architecture decision.",
  },
  {
    icon: Handshake,
    title: "Partnership",
    description: "We win when our clients win — long-term outcomes over short-term wins.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Constant experimentation with AI, cloud and security frontiers.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "Transparent communication, ethical AI and responsible engineering.",
  },
];

const leaders = [
  {
    title: "How we describe the team",
    bio: "Named leadership profiles are published only when the person, role, and any certification are confirmed. Somsuite does not use stock photos or placeholder executives on this page.",
  },
];

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#a8ef85] light:text-[#4e9e2f]">
    {children}
  </p>
);

const About = () => {
  return (
    <div className="bg-[#25362c] light:bg-background text-white light:text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(120,214,85,0.20), transparent 70%)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(rgba(120,214,85,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(120,214,85,0.4) 1px, transparent 1px)`,
            backgroundSize: "56px 56px",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 pt-40 pb-28 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#78d655]/25 bg-[#78d655]/[0.06] px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#78d655]" />
            <span className="text-sm font-medium text-[#a8ef85] light:text-[#4e9e2f]">About Somsuite</span>
          </div>
          <h1 className="mt-8 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            A technology firm engineering practical, secure systems.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65 light:text-foreground-muted md:text-xl">
            Somsuite Technology Solutions LLC is a multidisciplinary team of
            engineers, designers and security experts helping organizations
            modernize, scale and stay secure.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <SectionLabel>Our Story</SectionLabel>
              <h2 className="text-3xl font-bold leading-tight md:text-4xl">
                From a focused engineering studio to a technology partner.
              </h2>
              <div className="mt-8 space-y-6 text-base leading-relaxed text-white/65 light:text-foreground-muted">
                <p>
                  Somsuite was founded with a clear belief: modern enterprises
                  deserve software that is fast, secure and intelligent — without
                  the bloat of traditional consultancies.
                </p>
                <p>
                  Somsuite Technology Solutions LLC is based in Georgia. Where a
                  project involves healthcare, government, or finance, we
                  describe that as experience supporting those environments.
                  We do not claim a staffed 24/7 Security Operations Center.
                  Monitoring and support hours are defined in each engagement.
                </p>
                <p>
                  We are SaaS builders, cloud architects, AI engineers and
                  security analysts — united by craft and outcomes.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Card className="border-white/5 bg-white/[0.03] p-7 light:border-border light:bg-card">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#78d655]/12 text-[#a8ef85] light:text-[#4e9e2f] ring-1 ring-[#78d655]/20">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold">Mission</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65 light:text-foreground-muted">
                    To make world-class engineering, AI and security accessible to
                    every ambitious organization.
                  </p>
                </Card>
                <Card className="border-white/5 bg-white/[0.03] p-7 light:border-border light:bg-card">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#78d655]/12 text-[#a8ef85] light:text-[#4e9e2f] ring-1 ring-[#78d655]/20">
                    <Eye className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold">Vision</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65 light:text-foreground-muted">
                    A digital economy where intelligent, secure technology powers
                    every meaningful business.
                  </p>
                </Card>
              </div>
              <Card className="border-white/5 bg-white/[0.03] p-7 light:border-border light:bg-card">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a8ef85] light:text-[#4e9e2f]">
                  Tagline
                </p>
                <p className="mt-4 text-2xl font-bold tracking-tight">
                  &ldquo;Smart solutions. Secure systems.&rdquo;
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <SectionLabel>Core Values</SectionLabel>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            What we stand for
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card
                key={value.title}
                className="group border-white/5 bg-white/[0.03] p-7 transition-all duration-300 hover:border-[#78d655]/30 hover:bg-white/[0.05] light:border-border light:bg-card light:hover:bg-background-secondary"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-[#78d655]/12 text-[#a8ef85] light:text-[#4e9e2f] ring-1 ring-[#78d655]/20 transition-transform group-hover:scale-110">
                  <value.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65 light:text-foreground-muted">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <SectionLabel>Leadership</SectionLabel>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Leadership
          </h2>
          <div className="mt-14 max-w-3xl">
            {leaders.map((leader) => (
              <Card
                key={leader.title}
                className="border-white/5 bg-white/[0.03] p-7 light:border-border light:bg-card"
              >
                <h3 className="text-lg font-bold">{leader.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/65 light:text-foreground-muted">
                  {leader.bio}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
          <SectionLabel>Trust</SectionLabel>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Security &amp; compliance
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="border-white/5 bg-white/[0.03] p-7 light:border-border light:bg-card">
              <h3 className="text-lg font-bold">Security &amp; compliance practices</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/65 light:text-foreground-muted">
                Somsuite Technology Solutions LLC is committed to maintaining
                professional information-security, privacy, and quality-management
                practices. Internal practices are being developed with recognized
                industry standards in mind, including ISO/IEC 27001 principles.
                Somsuite does not currently represent itself as ISO/IEC 27001 or
                SOC 2 Type II certified or attested, and will not do so unless an
                independent assessment or certification process has been completed.
              </p>
            </Card>
            <Card className="border-white/5 bg-white/[0.03] p-7 light:border-border light:bg-card">
              <h3 className="text-lg font-bold">Compliance support</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/65 light:text-foreground-muted">
                We provide technology and security services designed to help
                clients address applicable requirements such as GDPR, HIPAA, and
                PCI DSS, where those requirements apply to the client&apos;s
                environment and scope. That support is not a company certification,
                and it is not a statement that every system or person is certified.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/5 light:border-border">
        <div className="mx-auto max-w-4xl px-4 py-28 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            Ready to build what comes next?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/65 light:text-foreground-muted">
            Let&apos;s discuss how our engineers, architects and security experts
            can move your business forward.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#78d655] px-8 text-base font-semibold text-[#25362c] shadow-[0_4px_24px_rgba(120,214,85,0.45)] hover:bg-[#65c247]"
            >
              <Link href="/contact">
                Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/15 bg-transparent px-8 text-base font-semibold text-white hover:bg-white/5 light:border-border light:text-foreground light:hover:bg-black/5"
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
