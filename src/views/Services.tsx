import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Code,
  Smartphone,
  Cloud,
  Shield,
  Eye,
  Briefcase,
  Bot,
  Server,
  Network,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
} from 'lucide-react';

const Services = () => {
const services = [
    {
      icon: Code,
      title: "Software Development",
      description: "Custom enterprise platforms engineered for scale, performance and longevity.",
      features: ["API & microservices", "DevSecOps pipelines", "Performance engineering"]
    },
    {
      icon: Smartphone,
      title: "Web & Mobile Applications",
      description: "Beautifully designed, accessible products across web, iOS and Android.",
      features: ["React & Next.js", "iOS / Android native", "Cross-platform Flutter"]
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Architecture, migration and modernization across AWS, Azure and GCP.",
      features: ["Lift-and-shift to cloud-native", "Kubernetes & serverless", "FinOps cost optimization"]
    },
    {
      icon: Shield,
      title: "Cybersecurity Services",
      description: "Offensive testing, defensive architecture and compliance programs.",
      features: ["Penetration testing", "Zero-trust architecture", "Compliance & readiness"]
    },
    {
      icon: Eye,
      title: "Security Monitoring",
      description: "Threat monitoring and incident response, with hours and scope defined in the engagement.",
      features: ["SIEM/SOAR engineering", "MDR & XDR", "Tabletop & IR playbooks"]
    },
    {
      icon: Briefcase,
      title: "IT Consulting",
      description: "Strategy, architecture and governance for technology leaders.",
      features: ["Digital strategy", "Enterprise architecture", "Vendor selection"]
    },
    {
      icon: Bot,
      title: "AI & Automation",
      description: "Production-grade LLM agents, RAG pipelines and intelligent automation.",
      features: ["LLM agent platforms", "RAG & vector search", "RPA & workflow AI"]
    },
    {
      icon: Server,
      title: "Managed IT Services",
      description: "Proactive operations and support for distributed organizations.",
      features: ["Helpdesk support", "Endpoint management", "Identity & access"]
    },
    {
      icon: Network,
      title: "Infrastructure Solutions",
      description: "On-prem, hybrid and edge infrastructure designed for resilience.",
      features: ["Data center modernization", "Network engineering", "Disaster recovery"]
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery",
      description: "We start by understanding your business, goals, and challenges through detailed consultation."
    },
    {
      step: "02", 
      title: "Strategy",
      description: "We develop a comprehensive strategy and roadmap tailored to your specific needs."
    },
    {
      step: "03",
      title: "Design",
      description: "Our team creates innovative designs and prototypes that bring your vision to life."
    },
    {
      step: "04",
      title: "Development",
      description: "We build your solution using cutting-edge technologies and best practices."
    },
    {
      step: "05",
      title: "Launch",
      description: "We deploy your solution and provide ongoing support to ensure success."
    }
  ];

  return (
    <div className="marketing-page">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, hsl(var(--brand-accent) / 0.22), transparent 70%)",
          }}
          aria-hidden
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="text-sm font-medium text-accent">Services</span>
          </div>
          <h1 className="mt-8 max-w-4xl text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
            Everything you need to build, secure and scale.
          </h1>
          <p className="mt-8 max-w-2xl text-lg md:text-xl text-foreground-muted leading-relaxed">
            A complete portfolio of engineering, cloud, security and AI services
            delivered by senior teams.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group flex flex-col p-7 border-glow card-hover bg-card"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 ring-1 ring-accent/20 transition-transform group-hover:scale-110">
                <service.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-foreground-muted leading-relaxed">{service.description}</p>

              <ul className="mt-6 space-y-2.5">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-2.5 text-sm text-foreground-muted">
                    <ArrowRight className="h-4 w-4 shrink-0 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
              >
                Discuss this service
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="marketing-section-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-accent">Process</span>
            </h2>
            <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
              We follow a proven methodology to ensure your project is delivered on time, 
              within budget, and exceeds your expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {process.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-foreground-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="marketing-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Choose <span className="text-accent">Somsuite Technology?</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Expert Team</h3>
                    <p className="text-foreground-muted">Our skilled professionals bring years of experience and cutting-edge expertise to every project.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Proven Results</h3>
                    <p className="text-foreground-muted">We have a track record of delivering successful projects that drive real business value.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Ongoing support</h3>
                    <p className="text-foreground-muted">Support and maintenance during the hours published on the contact page, or the window written into your agreement.</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="p-8 border-glow bg-card">
              <h3 className="text-2xl font-bold mb-6 text-center">Ready to Get Started?</h3>
              <p className="text-foreground-muted text-center mb-6">
                Let's discuss your project and how we can help bring your vision to life.
              </p>
              <div className="space-y-4">
                <Button variant="hero" className="w-full" asChild>
                  <Link href="/contact">
                    Start Your Project <ArrowRight className="ml-2" size={20} />
                  </Link>
                </Button>
                <Button variant="glass" className="w-full" asChild>
                  <Link href="/projects">View Our Portfolio</Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;