import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { FileDown, FileText, CheckCircle2, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import BackgroundMesh from '@/components/animations/BackgroundMesh';
import TextReveal from '@/components/animations/TextReveal';
import ScrollReveal from '@/components/animations/ScrollReveal';
import CardHover from '@/components/animations/CardHover';

export const metadata: Metadata = {
  title: 'Download Company Profile & Resources | ANK Global Dubai',
  description:
    'Download the ANK Global company profile and free practice guides on UAE e-invoicing, Corporate Tax, audited financial statements and VAT voluntary disclosures.',
};

export default function ResourcesPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const documents = [
    {
      title: 'ANK Global Company Profile 2027',
      category: 'Firm Brochure',
      format: 'PDF, 14 pages',
      size: '10 MB',
      desc: 'Who we are, our four practices and fifteen services, the 2027 e-invoicing mandate, how we work, our leadership team, the sectors we serve and how to reach us.',
      file: 'company-profile.pdf',
      featured: true,
    },
    {
      title: 'UAE E-Invoicing Readiness Guide 2027',
      category: 'New · Tax Guide',
      format: 'PDF, 6 pages',
      size: '2.2 MB',
      desc: 'Who is in scope, the ASP and go-live deadlines for every group, the penalties under Cabinet Decision No. 173 of 2026 and a six-step plan to go live on time.',
      file: 'uae-e-invoicing-readiness-guide-2027.pdf',
    },
    {
      title: 'UAE Corporate Tax Compliance Checklist',
      category: 'Regulatory Guide',
      format: 'PDF, 6 pages',
      size: '3.2 MB',
      desc: 'Rates, registration, Small Business Relief (now to 2029), free zone rules, transfer pricing, record keeping, filing deadlines and twelve checks before every return.',
      file: 'uae-corporate-tax-compliance-checklist.pdf',
    },
    {
      title: 'Audited Financial Statements & Free Zone Audit Guide',
      category: 'Audit Assurance',
      format: 'PDF, 5 pages',
      size: '2.5 MB',
      desc: 'Who needs an audit under company law, free zone rules and Ministerial Decision No. 84 of 2025, how the audit runs, the documents to prepare and common findings.',
      file: 'audited-financial-statements-free-zone-audit-guide.pdf',
    },
    {
      title: 'UAE VAT Voluntary Disclosure (Form 211) Roadmap',
      category: 'Tax Guide',
      format: 'PDF, 5 pages',
      size: '1.7 MB',
      desc: 'When an error must be disclosed, the AED 10,000 and 20-business-day rules, the penalty changes from 14 April 2026 and six steps to a clean correction.',
      file: 'uae-vat-voluntary-disclosure-roadmap.pdf',
    },
  ];

  return (
    <div className="space-y-16 py-8 pb-24">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-navy-950 text-white py-24 px-4 sm:px-6 lg:px-8 border-b border-navy-800">
        <BackgroundMesh />
        <div className="max-w-7xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Corporate Resources</span>
          </div>

          <TextReveal
            text="Download ANK Global Corporate Profile & Practice Guides"
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white max-w-4xl leading-tight"
          />

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed font-light">
            Access authoritative documentation, compliance scorecards, and regulatory roadmaps curated by our Chartered Accountants and Tax Advisors.
          </p>
        </div>
      </section>

      {/* Documents Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {documents.map((doc, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.08} className={doc.featured ? 'md:col-span-2' : undefined}>
              <CardHover className="h-full">
                <div className="bg-white rounded-3xl p-8 sm:p-9 border border-slate-200/90 shadow-sm hover:shadow-2xl hover:border-gold-400 transition-all flex flex-col justify-between space-y-6 h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-crimson-700 bg-crimson-50 px-3 py-1 rounded-full border border-crimson-200/60">
                        {doc.category}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">
                        {doc.format} • {doc.size}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-display font-bold text-navy-950 group-hover:text-crimson-600 transition-colors">
                      {doc.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                      {doc.desc}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <a
                      href={`${basePath}/downloads/${doc.file}`}
                      download
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center text-xs font-bold text-navy-950 hover:text-crimson-600 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-full bg-gold-50 text-gold-700 group-hover:bg-crimson-600 group-hover:text-white transition-colors flex items-center justify-center mr-2.5">
                        <FileDown className="w-4 h-4" />
                      </div>
                      <span>Download PDF</span>
                    </a>
                    <Link
                      href="/book-consultation"
                      className="text-xs text-slate-400 hover:text-navy-950 font-medium"
                    >
                      Talk to an advisor
                    </Link>
                  </div>
                </div>
              </CardHover>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
