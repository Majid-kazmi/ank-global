import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle,
  ArrowRight,
  Lock,
  TrendingUp,
  ChevronRight,
  Sparkles,
  Building2,
  FileCheck2,
  Landmark,
  Receipt,
  BookOpen,
  CalendarClock,
  MapPin,
} from 'lucide-react';
import { getArticles } from '@/lib/api';
import TaxCalculator from '@/components/TaxCalculator';
import ScrollReveal from '@/components/animations/ScrollReveal';
import CardHover from '@/components/animations/CardHover';
import MagneticButton from '@/components/animations/MagneticButton';
import HeroRevolutionSlider from '@/components/animations/HeroRevolutionSlider';

export const metadata: Metadata = {
  title: 'ANK Global | Chartered Accountants & Corporate Tax Advisors Dubai, UAE',
  description:
    'Award-winning corporate advisory, FTA certified UAE Corporate Tax (9%) compliance, statutory audit assurance, and virtual CFO governance across Dubai and Free Zones.',
};

/**
 * Homepage service cards: short, even-length copy (research: leading UAE firms
 * show a title + one sentence on cards; detail lives on the service page).
 */
const FEATURED_SERVICES: { slug: string; title: string; summary: string; icon: any; isNew?: boolean }[] = [
  {
    slug: 'e-invoicing-uae',
    title: 'E-Invoicing',
    summary: 'ASP onboarding, ERP integration and training before your 2027 go-live date.',
    icon: Receipt,
    isNew: true,
  },
  {
    slug: 'uae-corporate-tax',
    title: 'Corporate Tax',
    summary: 'Registration, impact assessment and annual return filing under the 9% regime.',
    icon: Landmark,
  },
  {
    slug: 'uae-vat-compliance',
    title: 'VAT Advisory',
    summary: 'VAT registration, quarterly returns and health checks with the FTA.',
    icon: Receipt,
  },
  {
    slug: 'audit-and-assurance',
    title: 'Statutory Audit',
    summary: 'ISA-based audits accepted by free zone authorities, banks and regulators.',
    icon: FileCheck2,
  },
  {
    slug: 'accounting-and-bookkeeping',
    title: 'Accounting & Bookkeeping',
    summary: 'Monthly books, management reports and IFRS-ready financial statements.',
    icon: BookOpen,
  },
  {
    slug: 'company-setup-uae',
    title: 'Company Setup',
    summary: 'Mainland and free zone licensing, visas and corporate bank accounts.',
    icon: Building2,
  },
];

const CREDENTIALS = [
  { icon: ShieldCheck, label: 'FTA Registered', sub: 'Tax Agency' },
  { icon: FileCheck2, label: '15 Services', sub: 'Tax & Audit' },
  { icon: Building2, label: 'Free Zones', sub: '& Mainland' },
  { icon: MapPin, label: 'Dubai Office', sub: 'Deira' },
];

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: 'Integrity & objectivity',
    text: 'Independent, unbiased reporting that banks and regulators trust.',
    tone: 'bg-crimson-50 text-crimson-600 border-crimson-100',
  },
  {
    icon: Lock,
    title: 'Strict confidentiality',
    text: 'Your records stay protected under NDA and UAE law.',
    tone: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  {
    icon: TrendingUp,
    title: 'Flexible engagement',
    text: 'Scopes tailored to start-ups, family offices and groups.',
    tone: 'bg-gold-50 text-gold-700 border-gold-200',
  },
];

function SectionHeading({
  eyebrow,
  title,
  linkHref,
  linkText,
  center = false,
  intro,
}: {
  eyebrow: string;
  title: string;
  linkHref?: string;
  linkText?: string;
  center?: boolean;
  intro?: string;
}) {
  return (
    <div
      className={
        center
          ? 'text-center space-y-3 max-w-2xl mx-auto'
          : 'flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-4'
      }
    >
      <div className="space-y-3">
        <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-crimson-600 bg-crimson-50 px-3 py-1 rounded-full border border-crimson-100">
          {eyebrow}
        </span>
        <h2 className="text-[26px] leading-[1.2] sm:text-4xl font-display font-bold text-[#090A0C] tracking-tight">
          {title}
        </h2>
        {intro && (
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{intro}</p>
        )}
      </div>
      {linkHref && linkText && (
        <Link
          href={linkHref}
          className="text-sm font-semibold text-crimson-700 hover:text-crimson-800 inline-flex items-center group shrink-0"
        >
          <span>{linkText}</span>
          <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      )}
    </div>
  );
}

export default async function HomePage() {
  const articlesData = await getArticles({ limit: 3 });
  const articles = (articlesData?.items || []).slice(0, 3);

  return (
    <div className="space-y-16 sm:space-y-24 lg:space-y-28 pb-16 sm:pb-24 overflow-hidden bg-slate-50">
      {/* 1. HERO SLIDER */}
      <HeroRevolutionSlider />

      {/* 1a. E-INVOICING DEADLINE ALERT */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 !mt-6 sm:!mt-10">
        <Link
          href="/services/e-invoicing-uae"
          className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 rounded-2xl bg-[#090A0C] text-white px-5 py-4 sm:px-7 sm:py-5 border border-gold-400/30 shadow-lg relative overflow-hidden"
        >
          <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-crimson-600 to-gold-400" />
          <div className="flex items-center gap-3 sm:gap-4 flex-1">
            <div className="w-10 h-10 rounded-xl bg-crimson-600/15 border border-crimson-500/30 flex items-center justify-center shrink-0">
              <CalendarClock className="w-5 h-5 text-gold-400" />
            </div>
            <div className="leading-snug">
              <p className="text-[11px] font-bold uppercase tracking-widest text-gold-400">E-Invoicing Deadline</p>
              <p className="text-sm sm:text-base font-semibold mt-0.5">
                Mandatory from 1 January 2027. SMEs must appoint an ASP by 31 March 2027.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center justify-center self-start sm:self-auto shrink-0 px-4 py-2.5 rounded-lg bg-crimson-600 group-hover:bg-crimson-500 text-xs font-bold uppercase tracking-wider transition-colors">
            Get ready now
            <ArrowRight className="w-3.5 h-3.5 ml-1.5 text-gold-300 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </Link>
      </section>

      {/* 1b. CREDENTIALS STRIP (facts only, no invented numbers) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 !mt-4 sm:!mt-6">
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
          {CREDENTIALS.map((c) => {
            const Icon = c.icon;
            return (
              <li key={c.label} className="bg-white flex items-center gap-3 px-4 py-3.5 sm:px-6 sm:py-5">
                <Icon className="w-5 h-5 text-crimson-600 shrink-0" />
                <div className="leading-tight">
                  <p className="text-[13px] sm:text-sm font-bold text-[#090A0C]">{c.label}</p>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">{c.sub}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 2. CORE PRACTICE AREAS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-7 sm:space-y-10">
        <ScrollReveal direction="up">
          <SectionHeading
            eyebrow="Our Services"
            title="Accounting, Tax & Audit Services"
            linkHref="/services"
            linkText="View all 15 services"
          />
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {FEATURED_SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.slug} direction="up" delay={idx * 0.05}>
                <Link
                  href={`/services/${service.slug}`}
                  className={`group flex flex-col h-full bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-7 border shadow-sm hover:shadow-xl hover:border-gold-400/50 transition-all ${service.isNew ? 'border-gold-400/70 ring-1 ring-gold-400/30' : 'border-slate-200/90'}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-crimson-50 border border-crimson-100 text-crimson-600 flex items-center justify-center group-hover:bg-crimson-600 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    {service.isNew && (
                      <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#090A0C] bg-gold-400 px-2 py-0.5 rounded-full">
                        New
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 sm:mt-5 text-[15px] sm:text-xl font-display font-bold text-[#090A0C] leading-snug group-hover:text-crimson-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="hidden sm:block mt-2 text-sm text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>
                  <span className="mt-auto pt-3 sm:pt-5 inline-flex items-center text-xs sm:text-sm font-semibold text-slate-500 group-hover:text-crimson-600 transition-colors">
                    Learn more
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 3. CORPORATE TAX & VAT ESTIMATOR */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-7 sm:space-y-10">
        <ScrollReveal direction="up">
          <SectionHeading
            center
            eyebrow="Free Tax Calculator"
            title="UAE Corporate Tax & VAT Estimator"
            intro="Estimate your 9% Corporate Tax or 5% VAT in seconds, including Small Business Relief (revenue up to AED 3M)."
          />
        </ScrollReveal>

        <TaxCalculator />
      </section>

      {/* 4. WHY ANK GLOBAL */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <ScrollReveal direction="right">
              <div className="space-y-6">
                <SectionHeading eyebrow="Why ANK Global" title="Why Dubai Businesses Choose ANK Global" />
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed -mt-2">
                  We act as a strategic partner, not just a compliance provider: protecting your business from penalties and helping it grow.
                </p>

                <ul className="space-y-4">
                  {PRINCIPLES.map((p) => {
                    const Icon = p.icon;
                    return (
                      <li key={p.title} className="flex items-start gap-3.5">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${p.tone}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="pt-0.5">
                          <h4 className="text-[15px] font-semibold text-[#090A0C]">{p.title}</h4>
                          <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">{p.text}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <Link
                  href="/about"
                  className="text-sm font-semibold text-crimson-700 hover:text-crimson-800 inline-flex items-center group"
                >
                  <span>More about ANK Global</span>
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal direction="left" delay={0.15}>
              <div className="bg-[#090A0C] rounded-3xl p-6 sm:p-10 lg:p-12 text-white relative overflow-hidden shadow-2xl border border-[#22242B]">
                <div className="absolute top-0 right-0 w-80 h-80 bg-crimson-600/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-400/8 rounded-full blur-3xl pointer-events-none" />

                <div className="space-y-6 sm:space-y-8 relative z-10">
                  <div className="border-b border-white/10 pb-6">
                    <div className="flex items-center gap-2 text-gold-400 text-[11px] font-bold uppercase tracking-widest">
                      <Sparkles className="w-4 h-4" />
                      <span>Our Mission</span>
                    </div>
                    <blockquote className="text-lg sm:text-2xl font-display italic text-slate-100 mt-3 leading-relaxed">
                      “To serve clients to their utmost satisfaction, enabling informed business decisions that add lasting value.”
                    </blockquote>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                    <div className="p-4 sm:p-5 rounded-2xl bg-[#131418] border border-white/5 space-y-1.5">
                      <span className="text-gold-400 font-bold text-xs uppercase tracking-wider block">
                        Dedicated Practice Units
                      </span>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        Work directly with Chartered Accountants and Tax Agents who know your sector.
                      </p>
                    </div>
                    <div className="p-4 sm:p-5 rounded-2xl bg-[#131418] border border-white/5 space-y-1.5">
                      <span className="text-crimson-400 font-bold text-xs uppercase tracking-wider block">
                        On-Time Filing
                      </span>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        Statutory checklists that keep VAT, Corporate Tax and ESR filings on schedule.
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                    <div>
                      <p className="text-sm font-semibold text-white">Speak to a partner</p>
                      <a href="tel:+971552138281" className="text-sm text-gold-400 font-mono">
                        +971 55 213 8281
                      </a>
                    </div>
                    <MagneticButton>
                      <Link
                        href="/book-consultation"
                        className="block px-7 py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-neutral-950 font-bold text-xs uppercase tracking-wider hover:from-gold-400 hover:to-gold-300 transition-all text-center shadow-lg btn-shimmer"
                      >
                        Book a Session
                      </Link>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. LATEST INSIGHTS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-7 sm:space-y-10">
        <ScrollReveal direction="up">
          <SectionHeading
            eyebrow="Insights"
            title="Latest UAE Tax & Accounting Insights"
            linkHref="/insights"
            linkText="View all insights"
          />
        </ScrollReveal>

        {/* Mobile: swipeable row. Tablet/desktop: 3-column grid */}
        <div className="-mx-5 px-5 sm:mx-0 sm:px-0 flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {articles.map((article: any, i: number) => (
            <ScrollReveal
              key={article.slug}
              direction="up"
              delay={i * 0.08}
              className="w-[82%] sm:w-[60%] md:w-auto shrink-0 snap-start"
            >
              <CardHover className="h-full">
                <article className="group bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-2xl transition-all flex flex-col h-full">
                  <div className="h-40 sm:h-48 overflow-hidden relative bg-[#090A0C]">
                    {article.coverImage && (
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    )}
                    <div className="absolute top-3 left-3 bg-[#090A0C]/85 backdrop-blur-md text-gold-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/10">
                      {article.category}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <div className="text-xs text-slate-400">
                      {new Date(article.publishedAt).toLocaleDateString('en-AE', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                      {' · '}
                      {article.readTimeMinutes} min read
                    </div>
                    <h3 className="mt-2 text-[17px] sm:text-xl font-display font-bold text-[#090A0C] group-hover:text-crimson-600 transition-colors leading-snug line-clamp-3">
                      <Link href={`/insights/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                    <Link
                      href={`/insights/${article.slug}`}
                      className="mt-auto pt-4 text-sm font-semibold text-crimson-700 inline-flex items-center"
                    >
                      Read article
                      <ChevronRight className="w-4 h-4 ml-0.5" />
                    </Link>
                  </div>
                </article>
              </CardHover>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 6. CONSULTATION BANNER */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#090A0C] via-[#131418] to-[#090A0C] rounded-3xl p-6 sm:p-12 lg:p-14 text-white border border-[#22242B] shadow-2xl">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-crimson-600/15 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-gold-400/10 rounded-full blur-[140px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-gold-400 bg-gold-400/10 px-3 py-1 rounded-full border border-gold-400/20">
                  Direct Partner Access
                </span>
                <h2 className="text-[26px] leading-[1.2] sm:text-4xl font-display font-bold text-white tracking-tight">
                  Need Help With UAE Tax or Audit?
                </h2>
                <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                  Talk to a senior Chartered Accountant. We review your structure, flag risks and give you a clear plan.
                </p>
                <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-6 text-sm text-slate-300">
                  <span className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-crimson-400 mr-2 mt-0.5 shrink-0" />
                    Office 402, Sheikh Saud Al Qasimi Bldg, Deira, Dubai
                  </span>
                  <a href="tel:+971552138281" className="flex items-start hover:text-white">
                    <CheckCircle className="w-4 h-4 text-gold-400 mr-2 mt-0.5 shrink-0" />
                    +971 55 213 8281
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <MagneticButton>
                  <Link
                    href="/book-consultation"
                    className="w-full py-3.5 sm:py-4 px-6 rounded-xl bg-gradient-to-r from-crimson-600 to-crimson-700 text-white font-bold text-xs uppercase tracking-wider text-center hover:from-crimson-500 hover:to-crimson-600 transition-all shadow-xl shadow-crimson-900/40 border border-crimson-400/30 block btn-shimmer"
                  >
                    Schedule a Meeting
                  </Link>
                </MagneticButton>

                <a
                  href="https://wa.me/971552138281"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 sm:py-4 px-6 rounded-xl bg-[#131418] border border-[#22242B] text-slate-200 hover:text-white hover:border-gold-400/40 font-semibold text-xs uppercase tracking-wider text-center transition-all shadow-md flex items-center justify-center"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
