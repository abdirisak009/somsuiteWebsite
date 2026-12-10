"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import Link from 'next/link';
import { 
  ShoppingCart, 
  FileText, 
  Handshake, 
  Factory, 
  Package, 
  Wallet, 
  BarChart3, 
  Clock, 
  Calculator, 
  CreditCard, 
  Receipt, 
  Database, 
  Users, 
  UserCog,
  CheckCircle2,
  ArrowRight,
  Zap,
  Shield,
  Globe,
  TrendingUp,
  Smartphone,
  Cloud,
  Lock,
  Star,
  X,
  Play,
  Award,
  Target,
  Rocket
} from 'lucide-react';
import { usePageContent } from '@/components/SiteContentProvider';
import productsFlowErpContent from '@/content/pages/products-flowerp';

const statIcons = [Package, Shield, Users, Star];

const moduleIcons = [
  ShoppingCart, FileText, Handshake, Factory, Package, Wallet, BarChart3,
  Clock, Calculator, CreditCard, Receipt, Database, Users, UserCog,
];
const moduleColors = [
  'from-blue-500 to-blue-600',
  'from-purple-500 to-purple-600',
  'from-green-500 to-green-600',
  'from-orange-500 to-orange-600',
  'from-cyan-500 to-cyan-600',
  'from-indigo-500 to-indigo-600',
  'from-pink-500 to-pink-600',
  'from-yellow-500 to-yellow-600',
  'from-red-500 to-red-600',
  'from-teal-500 to-teal-600',
  'from-violet-500 to-violet-600',
  'from-emerald-500 to-emerald-600',
  'from-sky-500 to-sky-600',
  'from-rose-500 to-rose-600',
];

const featureIcons = [
  Package, Zap, Shield, Globe, BarChart3, Smartphone,
  Cloud, Database, Rocket, Lock, Globe, BarChart3,
];
const featureColors = [
  'from-blue-500 to-cyan-500',
  'from-yellow-500 to-orange-500',
  'from-green-500 to-emerald-500',
  'from-purple-500 to-pink-500',
  'from-indigo-500 to-blue-500',
  'from-teal-500 to-cyan-500',
  'from-sky-500 to-blue-500',
  'from-violet-500 to-purple-500',
  'from-red-500 to-pink-500',
  'from-rose-500 to-red-500',
  'from-amber-500 to-yellow-500',
  'from-emerald-500 to-green-500',
];

const benefitIcons = [TrendingUp, Target, Award, Shield];
const benefitColors = [
  'from-green-500 to-emerald-500',
  'from-blue-500 to-cyan-500',
  'from-purple-500 to-pink-500',
  'from-red-500 to-rose-500',
];

const defaultScreenshots = productsFlowErpContent.screenshots.items;

const AsuitERP = () => {
  const c = usePageContent('products-flowerp', productsFlowErpContent);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const screenshots = c.screenshots.items.map((shot, i) => ({
    ...shot,
    image: shot.image || defaultScreenshots[i % defaultScreenshots.length].image,
  }));

  return (
    <div className="marketing-page">
      {/* Hero Section - Enhanced */}
      <section className="marketing-hero min-h-[90vh] flex items-center justify-center">
        {/* Advanced Animated Background */}
        <div className="absolute inset-0">
          {/* Dynamic Gradient Mesh */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent/20 via-transparent to-accent/10 animate-pulse" style={{ animationDuration: '8s' }} />
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-primary/20 via-transparent to-accent/15 animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
          </div>

          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `linear-gradient(hsl(var(--accent) / 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, hsl(var(--accent) / 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />

          {/* Floating Orbs */}
          <div className="absolute top-20 left-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl animate-float-delayed" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '12s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent/10 border-2 border-accent/30 text-accent mb-8 animate-fade-in backdrop-blur-sm shadow-lg">
            <Zap className="w-5 h-5" />
            <span className="text-sm font-bold tracking-wider">{c.hero.badge}</span>
          </div>
          
          {/* Main Title */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 animate-fade-in leading-tight">
            <span className="block mb-2 text-white light:text-foreground">{c.hero.titleStart}</span>
            <span className="block bg-gradient-to-r from-accent via-accent to-accent bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(214,254,92,0.5)]">
              {c.hero.titleHighlight}
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-2xl md:text-3xl text-white/90 light:text-foreground-muted max-w-4xl mx-auto mb-6 animate-fade-in font-medium">
            {c.hero.tagline}
          </p>

          <p className="text-lg md:text-xl text-white/70 light:text-foreground-muted max-w-3xl mx-auto mb-12 animate-fade-in leading-relaxed">
            {c.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-16 animate-fade-in">
            <Button size="lg" variant="accent" className="text-lg px-8 py-6 group shadow-2xl shadow-accent/30" asChild>
              <Link href={c.hero.primaryCtaHref}>
                <Play className="mr-2 w-5 h-5" />
                {c.hero.primaryCtaLabel}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm light:border-border light:text-foreground light:hover:bg-black/5" asChild>
              <Link href={c.hero.secondaryCtaHref}>
                {c.hero.secondaryCtaLabel}
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-fade-in">
            {c.hero.stats.map((stat, index) => {
              const StatIcon = statIcons[index % statIcons.length];
              return (
                <Card key={index} className="bg-background/40 backdrop-blur-md border-accent/20 p-6 hover:bg-background/60 hover:border-accent/40 transition-all duration-300 hover:scale-105">
                  <StatIcon className="w-8 h-8 text-accent mx-auto mb-3" />
                  <div className="text-3xl md:text-4xl font-bold text-accent mb-1">{stat.number}</div>
                  <div className="text-sm text-white/70 light:text-foreground-muted font-medium">{stat.label}</div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section className="marketing-section relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(120,214,85,0.12),transparent_70%)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
              <Package className="w-4 h-4" />
              <span className="text-sm font-medium">{c.modules.badge}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {c.modules.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {c.modules.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {c.modules.items.map((module, index) => {
              const ModuleIcon = moduleIcons[index % moduleIcons.length];
              const moduleColor = moduleColors[index % moduleColors.length];
              return (
              <div
                key={index}
                className="group relative bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-1"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Icon Container */}
                <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${moduleColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <ModuleIcon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-accent transition-colors">
                  {module.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {module.description}
                </p>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 group-hover:from-accent/10 group-hover:via-accent/5 group-hover:to-transparent transition-all duration-300 pointer-events-none" />
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Screenshots Section */}
      <section className="marketing-section-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary-foreground mb-6">
              <BarChart3 className="w-4 h-4" />
              <span className="text-sm font-medium">{c.screenshots.badge}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {c.screenshots.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {c.screenshots.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {screenshots.map((screenshot, index) => (
              <Card
                key={index}
                className="group relative bg-card rounded-xl overflow-hidden border-2 border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/20 hover:-translate-y-2 cursor-pointer"
                onClick={() => setSelectedImage(screenshot.image)}
              >
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-background-secondary to-background-tertiary">
                  <img
                    src={screenshot.image}
                    alt={screenshot.title}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-70 group-hover:opacity-50 transition-opacity" />
                  
                  {/* Overlay Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-accent/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl">
                      <BarChart3 className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6 bg-gradient-to-b from-card to-card/80">
                  <Badge className="mb-3 bg-accent/10 text-accent border-accent/20">
                    {index + 1} {c.screenshots.countSeparator} {screenshots.length}
                  </Badge>
                  <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-accent transition-colors">
                    {screenshot.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {screenshot.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {/* Image Modal */}
          <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
            <DialogContent className="max-w-6xl max-h-[90vh] p-0 gap-0 bg-background/95 backdrop-blur-xl">
              {selectedImage && (
                <div className="relative">
                  <img
                    src={selectedImage}
                    alt={c.screenshots.modalImageAlt}
                    className="w-full h-auto max-h-[90vh] object-contain"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-4 right-4 bg-background/80 hover:bg-background"
                    onClick={() => setSelectedImage(null)}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* Key Features */}
      <section className="marketing-section relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-primary/5">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent mb-6">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-sm font-medium">{c.features.badge}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {c.features.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {c.features.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {c.features.items.map((feature, index) => {
              const FeatureIcon = featureIcons[index % featureIcons.length];
              const featureColor = featureColors[index % featureColors.length];
              return (
                <Card
                  key={index}
                  className="group relative p-6 bg-card/50 backdrop-blur-sm border-2 border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1 overflow-hidden"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${featureColor} opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-300`} />
                  <div className="relative z-10 flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${featureColor} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <FeatureIcon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-foreground font-semibold text-base leading-relaxed pt-2">{feature}</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="marketing-section-muted relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--accent)) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent mb-6">
              <Award className="w-4 h-4" />
              <span className="text-sm font-medium">{c.benefits.badge}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {c.benefits.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {c.benefits.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {c.benefits.items.map((benefit, index) => {
              const BenefitIcon = benefitIcons[index % benefitIcons.length];
              const benefitColor = benefitColors[index % benefitColors.length];
              return (
                <Card
                  key={index}
                  className="group relative p-8 bg-card/50 backdrop-blur-sm border-2 border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-2 overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${benefitColor} opacity-0 group-hover:opacity-10 rounded-full blur-3xl transition-opacity duration-300`} />
                  <div className="relative z-10">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${benefitColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <BenefitIcon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-accent transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {benefit.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced */}
      <section className="marketing-cta py-24 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl animate-float-delayed" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '15s' }} />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent/20 border-2 border-accent/40 text-accent mb-8 backdrop-blur-sm shadow-lg">
            <Rocket className="w-5 h-5" />
            <span className="text-sm font-bold tracking-wider">{c.cta.badge}</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white">
            {c.cta.titleStart}{' '}
            <span className="bg-gradient-to-r from-accent to-accent bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(214,254,92,0.5)] light:drop-shadow-none">
              {c.cta.titleHighlight}
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            {c.cta.description}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="accent" className="text-lg px-10 py-7 group shadow-2xl shadow-accent/30" asChild>
              <Link href={c.cta.primaryHref}>
                <Play className="mr-2 w-5 h-5" />
                {c.cta.primaryLabel}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-10 py-7 border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm light:border-border light:text-foreground light:hover:bg-black/5" asChild>
              <Link href={c.cta.secondaryHref}>
                {c.cta.secondaryLabel}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AsuitERP;
