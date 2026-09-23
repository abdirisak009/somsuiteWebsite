import { Card } from '@/components/ui/card';
import { Mail } from 'lucide-react';
import Link from 'next/link';

const Team = () => {
  return (
    <div className="marketing-page">
      {/* Hero Section */}
      <section className="marketing-hero">
        <div className="absolute inset-0 opacity-10">
          <div className="tech-pattern absolute inset-0" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white light:text-foreground mb-6">
            Meet Our <span className="text-accent">Team</span>
          </h1>
          <p className="text-xl text-white/80 light:text-foreground-muted max-w-3xl mx-auto">
            People behind the work, named only when the bios are confirmed
          </p>
        </div>
      </section>

      <section className="marketing-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Named team profiles</h2>
            <p className="text-foreground-muted leading-relaxed mb-4">
              Somsuite publishes a person&apos;s name, role, and any certification only after they are confirmed as current. This page does not list individual staff until that information is ready.
            </p>
            <a
              href="mailto:info@somsuite.tech"
              className="inline-flex items-center gap-2 text-accent font-medium"
            >
              <Mail className="w-4 h-4" />
              info@somsuite.tech
            </a>
            <p className="mt-4 text-sm text-foreground-muted">
              Open roles, if any, are listed on the{" "}
              <Link href="/about/careers" className="text-accent underline-offset-2 hover:underline">
                careers page
              </Link>
              .
            </p>
          </Card>
        </div>
      </section>

      {/* Culture Section */}
      <section className="marketing-section-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Our <span className="text-accent">Culture</span>
            </h2>
            <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
              Building a workplace where innovation thrives and people grow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Innovation First",
                description: "We encourage creative thinking and embrace new technologies to deliver cutting-edge solutions."
              },
              {
                title: "Continuous Learning",
                description: "Professional development is encouraged. A certification is mentioned only when it is current and held by the person doing the work."
              },
              {
                title: "Work-Life Balance",
                description: "We believe in maintaining a healthy balance between professional excellence and personal well-being."
              },
              {
                title: "Collaboration",
                description: "Teamwork drives our success. We foster an environment of mutual support and shared goals."
              },
              {
                title: "Client Focus",
                description: "Our clients' success is our success. We go above and beyond to deliver exceptional value."
              },
              {
                title: "Diversity & Inclusion",
                description: "We celebrate diverse perspectives and create an inclusive environment for all team members."
              }
            ].map((value, i) => (
              <Card key={i} className="p-8 hover:border-accent transition-all hover:shadow-xl">
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-foreground-muted leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;
