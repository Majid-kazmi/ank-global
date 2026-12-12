export const FALLBACK_SETTINGS = {
  site_name: 'ANK Global Chartered Accountants and Advisors',
  tagline: 'Premier UAE Audit, Tax, Advisory & Corporate Finance Solutions',
  phone: '+971 55 213 8281',
  whatsapp: '+971 55 213 8281',
  email: 'info@ankglobal.co',
  careers_email: 'careers@ankglobal.co',
  address_primary: 'Office No. 402, Sheikh Saud Al Qasimi Building (Prime Medical Centre Building), Opposite Al Reef Mall – 159 Salah Al Din St – Deira – Dubai, UAE',
  po_box: 'P.O. Box 37212, Dubai, UAE',
  working_hours: 'Monday - Friday: 9:00 AM - 6:00 PM',
};

export const FALLBACK_SERVICES = [
  {
    id: 's0',
    slug: 'e-invoicing-uae',
    title: 'UAE E-Invoicing Implementation',
    category: 'Tax Services',
    shortDescription: 'End-to-end readiness for the UAE e-invoicing mandate: ASP selection, ERP integration and team training before your go-live date.',
    fullDescription: 'The UAE is replacing PDF and paper invoices with a national e-invoicing system. Under Ministerial Decision No. 244 of 2025 (as amended by Ministerial Decision No. 66 of 2026), businesses with revenue of AED 50 million or more must go live on 1 January 2027. Businesses below AED 50 million must appoint an Accredited Service Provider (ASP) by 31 March 2027 and go live on 1 July 2027.\n\nANK Global manages the whole move for you: a readiness check of your invoicing data, help choosing and onboarding an accredited provider, connecting your accounting or ERP system, test runs and staff training, so your first e-invoice goes out correctly and on time.',
    features: [
      'E-Invoicing Readiness & Data Gap Assessment',
      'Accredited Service Provider (ASP) Selection & Onboarding',
      'ERP & Accounting System Integration (Zoho, Odoo, SAP, Tally)',
      'Invoice Data Mapping, VAT Treatment & TRN Validation',
      'Test Runs and Go-Live Support',
      'Finance Team Training & Process Documentation'
    ],
    deliverables: [
      'E-Invoicing Readiness Report with Your Deadline',
      'ASP Comparison & Onboarding Plan',
      'Tested System Integration',
      'Go-Live Checklist & Team Training Session'
    ],
    faqs: [
      {
        question: 'When does e-invoicing become mandatory in the UAE?',
        answer: 'Businesses with revenue of AED 50 million or more must implement e-invoicing by 1 January 2027. Businesses below AED 50 million must appoint an ASP by 31 March 2027 and implement by 1 July 2027. Government entities must implement by 1 October 2027.'
      },
      {
        question: 'Is a PDF invoice sent by email still valid?',
        answer: 'No. Once your go-live date arrives, B2B and B2G invoices must be issued in a structured electronic format and exchanged through an Accredited Service Provider, not as PDF or paper.'
      },
      {
        question: 'What is the penalty for missing the deadline?',
        answer: 'Under Cabinet Decision No. 173 of 2026, failing to implement e-invoicing on time carries a fine of AED 5,000 plus AED 5,000 for each month it continues, up to AED 50,000 in any 12-month period.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'UAE E-Invoicing Implementation & ASP Onboarding | ANK Global Dubai',
    metaDescription: 'Get ready for UAE e-invoicing. Deadlines 1 January 2027 (AED 50M+) and 1 July 2027. ASP selection, ERP integration and training by ANK Global.',
  },
  {
    id: 's1',
    slug: 'uae-corporate-tax',
    title: 'UAE Corporate Tax Advisory & Filing',
    category: 'Tax Services',
    shortDescription: 'Comprehensive Federal Corporate Tax compliance, tax registration, transfer pricing, and small business relief under Federal Decree-Law No. 47 of 2022.',
    fullDescription: 'The UAE Federal Corporate Tax regime is an essential consideration for all businesses operating across the Emirates. Under Federal Decree-Law No. 47 of 2022, taxable persons must register with the Federal Tax Authority (FTA), maintain compliant IFRS financial statements, calculate taxable income with accurate non-deductible adjustments, and submit their Corporate Tax returns within 9 months of the financial year-end.\n\nANK Global conducts formal Corporate Tax Readiness Assessments, identifies Qualifying Free Zone Person (QFZP 0%) opportunities, structures intercompany transactions to meet Transfer Pricing standards, and manages timely electronic submissions via the FTA EmaraTax platform.',
    features: [
      'Corporate Tax Registration & TRN issuance with FTA',
      'Corporate Tax Impact Assessment & Financial Restructuring',
      'Qualifying Free Zone Person (QFZP) 0% Eligibility Audit',
      'Small Business Relief (SBR) Optimization (< AED 3M Revenue)',
      'Transfer Pricing Documentation (Local File & Master File)',
      'Annual Corporate Tax Return Preparation & Timely Submission'
    ],
    deliverables: [
      'Corporate Tax Readiness & Impact Report',
      'Official FTA Registration Certificate',
      'Tax Adjusted Financial Computations',
      'Submitted Tax Return with FTA Confirmation Receipt'
    ],
    faqs: [
      {
        question: 'What is the UAE Corporate Tax rate and threshold?',
        answer: 'The standard statutory Corporate Tax rate is 9% on taxable income exceeding AED 375,000. Taxable income up to AED 375,000 is taxed at 0% to encourage small enterprises and startups.'
      },
      {
        question: 'Do Free Zone companies have to register for Corporate Tax?',
        answer: 'Yes. All Free Zone entities must register for Corporate Tax regardless of whether they qualify for the 0% Qualifying Free Zone Person (QFZP) tax rate.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'UAE Corporate Tax Advisory & Return Filing | ANK Global Dubai',
    metaDescription: 'Expert UAE Corporate Tax services in Dubai. FTA tax registration, QFZP 0% advisory, transfer pricing, small business relief, and compliant return filing.',
  },
  {
    id: 's2',
    slug: 'uae-vat-compliance',
    title: 'UAE VAT Advisory & Return Filing',
    category: 'Tax Services',
    shortDescription: 'End-to-end Value Added Tax solutions: FTA registration, return filing, VAT health checks, input tax recovery optimization, and tax audit representation.',
    fullDescription: 'Value Added Tax (VAT) in the UAE applies at a standard rate of 5% on taxable supplies of goods and services. Since its introduction, the Federal Tax Authority has heightened auditing standards, requiring rigorous compliance with tax invoicing requirements, reverse charge mechanisms, and input tax apportionment rules.\n\nANK Global provides thorough VAT health checks to ensure your company avoids severe administrative penalties. Our tax agents prepare monthly and quarterly VAT returns, represent clients during FTA tax audits, and file Voluntary Disclosures (Form 211) when adjustments are needed.',
    features: [
      'VAT Registration, De-registration, and Tax Group Formation',
      'Quarterly & Monthly VAT Return Preparation and Filing',
      'VAT Health Check & Historical Transaction Review',
      'Voluntary Disclosure Form 211 Filing for Error Corrections',
      'FTA Reconsideration & Penalty Waiver Submissions',
      'Input VAT Apportionment & Designated Zone Goods Scoping'
    ],
    deliverables: [
      'FTA Approved VAT Certificate (Tax Registration Number)',
      'Quarterly Filed VAT 201 Return Acknowledgement',
      'VAT Compliance & Risk Assessment Audit Memo',
      'Tax Agency Representation Letter'
    ],
    faqs: [
      {
        question: 'What is the mandatory threshold for VAT registration in UAE?',
        answer: 'Businesses with taxable supplies and imports exceeding AED 375,000 in the preceding 12 months or expected in the next 30 days must mandatorily register for VAT. Voluntary registration is available at AED 187,500.'
      },
      {
        question: 'What happens if a company files its VAT return late?',
        answer: 'Late filing or late payment attracts automatic administrative penalties starting at AED 1,000 for the first offense, increasing for recurring defaults, alongside monthly percentage interest charges on outstanding tax.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'UAE VAT Advisory & Return Filing Services Dubai | ANK Global',
    metaDescription: 'Complete UAE VAT compliance in Dubai. VAT registration, quarterly filing, VAT health checks, input tax optimization, and FTA audit representation.',
  },
  {
    id: 's3',
    slug: 'excise-tax-advisory',
    title: 'Excise Tax Advisory & Compliance',
    category: 'Tax Services',
    shortDescription: 'Specialist compliance for excise goods: carbonated drinks, energy drinks, tobacco products, and electronic smoking devices under Federal Decree-Law No. 7 of 2017.',
    fullDescription: 'Excise Tax is levied on specific goods that are considered harmful to human health or the environment. Operating within the excise supply chain requires designated zone registration, accurate tax price calculations (Retail Sales Price RSP methodology), and strict digital tax stamp adherence.\n\nANK Global provides advisory services to manufacturers, importers, and warehouse keepers, ensuring complete compliance with the FTA Excise Tax framework and digital tracking regulations.',
    features: [
      'Excise Tax Registration for Entities and Specific Goods',
      'Designated Zone Registration & Warehouse Keeper Compliance',
      'Monthly Excise Tax Return Calculation & Electronic Filing',
      'Digital Tax Stamps (DTS) Application & Tracking Management',
      'Customs Clearance Coordination & Import Declaration Verification'
    ],
    deliverables: [
      'Excise Tax Registration Certificate',
      'Designated Zone Warehouse Certification',
      'Monthly Excise Return Submission Records'
    ],
    faqs: [
      {
        question: 'What are the current UAE Excise Tax rates?',
        answer: 'The rates are 50% on carbonated drinks and sweetened beverages, 100% on energy drinks, 100% on tobacco and electronic smoking devices, and 100% on liquids used in electronic smoking devices.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'Excise Tax Advisory & Designated Zone Filing Dubai | ANK Global',
    metaDescription: 'Expert UAE Excise Tax consultants in Dubai. Registration of excise goods, designated warehouse compliance, digital tax stamps, and FTA filings.',
  },
  {
    id: 's4',
    slug: 'economic-substance-regulations',
    title: 'Economic Substance Regulations (ESR)',
    category: 'Tax Services',
    shortDescription: 'Comprehensive guidance on Cabinet Resolution No. 57 of 2020: Relevant Activity scoping, core income-generating activities (CIGA), notifications, and annual substance reporting.',
    fullDescription: 'The UAE Economic Substance Regulations (ESR) mandate that onshore and Free Zone companies carrying out defined Relevant Activities maintain genuine commercial substance within the UAE. Licensees must demonstrate adequate employees, operational expenditures, and local physical presence.\n\nANK Global conducts rigorous ESR assessments, files mandatory annual notifications via the Ministry of Finance portal, and prepares technical substance reports to eliminate multi-thousand Dirham non-compliance penalties.',
    features: [
      'Relevant Activity Scoping across 9 Statutory Business Categories',
      'Core Income-Generating Activities (CIGA) Substance Review',
      'Annual ESR Notification Filing via the Ministry of Finance Portal',
      'Detailed ESR Annual Report Preparation with Accounting Reconciliation',
      'Appeals and Penalty Relief Submissions with Ministry Regulatory Bodies'
    ],
    deliverables: [
      'ESR Technical Scoping & Substance Opinion Memorandum',
      'Ministry of Finance Filed Notification Receipt',
      'Final Annual ESR Report Filing Submission Record'
    ],
    faqs: [
      {
        question: 'What are the 9 Relevant Activities subject to ESR?',
        answer: 'Banking, Insurance, Investment Fund Management, Lease-Finance, Headquarters, Shipping, Holding Company, Intellectual Property, and Distribution & Service Centre businesses.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'Economic Substance Regulations (ESR) UAE | ANK Global Dubai',
    metaDescription: 'UAE Economic Substance Regulations compliance services in Dubai. Relevant activity scoping, ESR notifications, annual reporting, and penalty mitigation.',
  },
  {
    id: 's5',
    slug: 'audit-and-assurance',
    title: 'Statutory Audit & Assurance Services',
    category: 'Financial & Audit',
    shortDescription: 'Independent statutory financial audits meeting International Standards on Auditing (ISA) and IFRS. Approved auditors across mainland DED and major UAE Free Zones.',
    fullDescription: 'Independent, high-integrity financial audits are vital for regulatory licensing compliance, banking facilities, and institutional stakeholder confidence. ANK Global delivers meticulous statutory audit and assurance services adhering strictly to International Standards on Auditing (ISA) and International Financial Reporting Standards (IFRS).\n\nOur certified audit opinions are accredited by all major UAE Free Zone authorities—including DMCC, DIFC, JAFZA, DAFZA, IFZA—and all tier-1 UAE banks and judicial departments.',
    features: [
      'Independent Statutory Financial Statement Audits (IFRS / ISA)',
      'Free Zone License Renewal Audit Submissions (DMCC, DIFC, JAFZA, etc.)',
      'Internal Audit & Internal Control Effectiveness Reviews',
      'Agreed-Upon Procedures (AUP) & Forensic Accounting Investigations',
      'Special Purpose Audits for M&A, Liquidation, and Joint Ventures',
      'Bank Facility Audits & Debt Covenant Certification'
    ],
    deliverables: [
      'Signed Independent Auditor’s Report & Audited Financial Statements',
      'Management Letter detailing Internal Control Enhancements',
      'Free Zone Portal Approved Audit Upload Acknowledgement'
    ],
    faqs: [
      {
        question: 'Which UAE Free Zones require mandatory statutory audit?',
        answer: 'DMCC, DIFC, JAFZA, DAFZA, RAKEZ, and SAIF Zone require mandatory annual audited financial statements for company trade license renewal.'
      },
      {
        question: 'Are ANK Global audit reports accepted by UAE banks?',
        answer: 'Yes. ANK Global is recognized and accepted across major commercial banks in the UAE for working capital facilities, letters of credit, and corporate banking reviews.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'Statutory Audit & Assurance Services Dubai | ANK Global',
    metaDescription: 'Ministry approved statutory auditors in Dubai. Financial statement audits meeting ISA/IFRS standards, Free Zone license renewals, and internal control reviews.',
  },
  {
    id: 's6',
    slug: 'accounting-and-bookkeeping',
    title: 'Accounting & Bookkeeping Services',
    category: 'Financial & Audit',
    shortDescription: 'Cloud-enabled, IFRS-compliant accounting: daily ledger maintenance, bank reconciliations, monthly MIS reporting, backlog accounting cleanup, and payroll.',
    fullDescription: 'Accurate, timely financial records are the cornerstone of any sustainable enterprise. With the enforcement of UAE Corporate Tax, maintaining verified books of accounts supported by source documents is now a federal legal obligation under Federal Decree-Law No. 47.\n\nANK Global provides complete outsourced accounting solutions, integrating cloud-based platforms like Zoho Books, Xero, QuickBooks, and Odoo. Our experienced accountants ensure seamless ledger maintenance, reconciled banking transactions, and strategic monthly management reports.',
    features: [
      'Daily, Weekly, and Monthly General Ledger Maintenance',
      'Multi-Currency Bank, Credit Card, and Payment Gateway Reconciliation',
      'Monthly Management Accounts (P&L, Balance Sheet, Cash Flow)',
      'Accounts Payable (AP) and Accounts Receivable (AR) Aging Management',
      'Backlog Accounting Recovery & Multi-Year Ledger Reconciliation',
      'WPS-Compliant Payroll Processing & Employee Gratuity Accruals'
    ],
    deliverables: [
      'Monthly Executive Management Information System (MIS) Reports',
      'Reconciled General Ledger & Trial Balance',
      'Audit-Ready Electronic Accounting Records File',
      'Periodic Cash Flow Forecasts'
    ],
    faqs: [
      {
        question: 'Is accounting mandatory for all companies in the UAE?',
        answer: 'Yes. Under both the UAE Commercial Companies Law and the Federal Corporate Tax Law, every business entity is legally required to keep accurate financial records for a minimum of 5 to 7 years.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'Accounting & Bookkeeping Services Dubai UAE | ANK Global',
    metaDescription: 'Professional accounting and bookkeeping services in Dubai. Cloud accounting setup, backlog recovery, monthly MIS reporting, and IFRS compliant books.',
  },
  {
    id: 's7',
    slug: 'corporate-finance',
    title: 'Corporate Finance & Business Valuation',
    category: 'Financial & Audit',
    shortDescription: 'Institutional financial advisory: discounted cash flow (DCF) valuations, bank debt syndication, financial feasibility studies, and buy-side M&A due diligence.',
    fullDescription: 'Expanding market share, acquiring target businesses, or securing debt financing demands institutional financial analysis. ANK Global assists business leaders, private equity groups, and family offices in evaluating transactions and deploying capital effectively.\n\nOur corporate finance professionals build robust financial models, perform forensic due diligence, and author authoritative feasibility studies recognized by regional commercial banks and sovereign wealth funds.',
    features: [
      'Business Valuation using DCF, Market Multiples, and NAV Methodologies',
      'Financial & Commercial Feasibility Studies for New UAE Ventures',
      'M&A Financial Due Diligence & Quality of Earnings (QoE) Analysis',
      'Corporate Debt Restructuring, Refinancing & Working Capital Structuring',
      'Financial Modeling for Investor Pitch Decks and Private Placements'
    ],
    deliverables: [
      'Certified Business Valuation Report',
      'Bank-Ready Comprehensive Feasibility Study',
      'Transaction Due Diligence Findings Memorandum'
    ],
    faqs: [
      {
        question: 'When is a formal business valuation required in the UAE?',
        answer: 'Valuations are required for partner buy-ins or exits, mergers and acquisitions, capital increases, securing bank finance, corporate restructuring, and resolving shareholder disputes.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'Corporate Finance & Business Valuation Dubai | ANK Global',
    metaDescription: 'Strategic corporate finance advisory in Dubai. Business valuations, M&A financial due diligence, feasibility studies, and debt syndication support.',
  },
  {
    id: 's8',
    slug: 'management-consultancy',
    title: 'Strategic Management Consultancy',
    category: 'Advisory & Consulting',
    shortDescription: 'Business transformation, corporate restructuring, KPI architecture, internal process optimization, and corporate governance frameworks across UAE sectors.',
    fullDescription: 'Sustained profitability requires robust operational systems, clear key performance indicators, and forward-looking corporate governance. ANK Global’s management consultants partner with executive leadership to identify operational bottlenecks, design scalable organizational structures, and implement performance controls.\n\nWe provide the objective, data-backed insights necessary to steer companies toward sustainable growth in competitive UAE markets.',
    features: [
      'Corporate Governance Frameworks & Board Reporting Structures',
      'Standard Operating Procedures (SOPs) Design for Finance & Operations',
      'Cost Rationalization & Profit Margin Enhancement Programs',
      'Key Performance Indicator (KPI) Architecture & Executive Dashboards',
      'Organizational Restructuring & Change Management'
    ],
    deliverables: [
      'Operational Assessment & Performance Gap Analysis Report',
      'Institutional Standard Operating Procedures Manual',
      'Executive KPI Performance Monitoring Dashboard'
    ],
    faqs: [
      {
        question: 'How do management consultancy services benefit UAE SMEs?',
        answer: 'Consultancy provides SMEs with the corporate governance, automated financial controls, and scalable structures typically only available to large multinationals, driving operational efficiency and profitability.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'Strategic Management Consultancy Dubai | ANK Global',
    metaDescription: 'Management consultancy in Dubai UAE. Business strategy, corporate restructuring, organizational SOPs, cost optimization, and performance dashboards.',
  },
  {
    id: 's9',
    slug: 'smart-sourcing',
    title: 'Smart Sourcing & Virtual CFO Support',
    category: 'Advisory & Consulting',
    shortDescription: 'Flexible executive financial leadership: fractional CFO advisory, board-level reporting, cash flow runway management, and specialized outsourced accounting teams.',
    fullDescription: 'Securing experienced CFO leadership is often prohibitively expensive for high-growth enterprises and SMEs. ANK Global’s Smart Sourcing and Virtual CFO solutions deliver seasoned financial leadership on a flexible, fractional retainer.\n\nOur Virtual CFOs participate in executive board meetings, supervise internal finance personnel, model scenario forecasts, and negotiate with banks and investors—delivering institutional expertise tailored to your operational velocity.',
    features: [
      'Fractional CFO Strategic Direction & Boardroom Financial Guidance',
      'Dynamic 13-Week Cash Flow Forecasting & Runway Optimization',
      'Oversight & Quality Review of Internal Accounting Operations',
      'Banking Relationship Management & Credit Facility Negotiations',
      'Investor Reporting Packages & Capital Allocation Strategies'
    ],
    deliverables: [
      'Monthly Board-Level Executive CFO Pack',
      'Live Rolling Cash Flow Model',
      'Financial Strategy & Growth Roadmap'
    ],
    faqs: [
      {
        question: 'What is the advantage of a Virtual CFO over an in-house CFO?',
        answer: 'A Virtual CFO delivers top-tier financial expertise at a fraction of the cost of a full-time executive, while providing access to our entire multi-disciplinary firm of tax agents, auditors, and IT consultants.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'Virtual CFO Services & Smart Sourcing in UAE | ANK Global',
    metaDescription: 'Fractional CFO and smart sourcing services in Dubai. High-level financial guidance, cash flow planning, KPI tracking, and finance automation.',
  },
  {
    id: 's10',
    slug: 'professional-development',
    title: 'Professional Developments & Finance Training',
    category: 'Advisory & Consulting',
    shortDescription: 'Customized executive masterclasses, IFRS technical updates, UAE Corporate Tax workshops, and financial governance training for boardrooms and finance teams.',
    fullDescription: 'With the rapid enactment of federal economic legislation in the UAE—including Federal Decree-Law No. 47 on Corporate Tax, Ministerial Decision No. 120 on Transfer Pricing, and evolving IFRS accounting standards—continuous professional development is mandatory for leadership and finance teams.\n\nANK Global’s senior Chartered Accountants deliver high-impact, practical training programs for CFOs, financial controllers, accountants, and non-financial executives. Each course is tailored to your industry, focusing on compliance checklists, automated ERP entries, risk mitigation, and strategic financial leadership.',
    features: [
      'UAE Corporate Tax (9%) & Transfer Pricing Technical Workshops',
      'IFRS Standards Updates & Financial Statement Presentation',
      'UAE VAT Advanced Compliance, Reverse Charge & Invoicing Rules',
      'Executive Financial Literacy for Founders and Board Directors',
      'Internal Controls, Fraud Risk & Anti-Money Laundering (AML) Protocols',
      'Interactive Case Studies with Real-World UAE Precedents'
    ],
    deliverables: [
      'Customized Training Curriculum & Technical Presentation Slides',
      'Comprehensive Regulatory Reference Manual & Checklist Pack',
      'Certificate of Completion for Continuing Professional Education (CPE)',
      'Post-Training Q&A Session and Advisory Consultation with Partners'
    ],
    faqs: [
      {
        question: 'Can ANK Global conduct on-site corporate training at our offices?',
        answer: 'Yes. We deliver tailored corporate training sessions both on-site at your company premises across the UAE and virtually via interactive live masterclasses.'
      },
      {
        question: 'Are these courses suitable for non-financial executives?',
        answer: 'Yes, we offer specialized "Finance for Non-Finance Managers" masterclasses specifically structured to demystify balance sheets, tax impact, and cash flow governance.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'Professional Developments & Finance Training UAE | ANK Global',
    metaDescription: 'Executive finance training and professional development in Dubai. UAE Corporate Tax, VAT, IFRS updates, and boardroom financial governance masterclasses.',
  },
  {
    id: 's11',
    slug: 'company-setup-uae',
    title: 'Company Setup in UAE – Mainland & Free Zones',
    category: 'Business Setup & Tech',
    shortDescription: 'Turnkey business setup across Dubai Mainland (DED), Free Zones (DMCC, DIFC, IFZA, DAFZA, JAFZA), and Offshore jurisdictions with full regulatory licensing.',
    fullDescription: 'Selecting the optimal corporate structure is foundational to long-term tax efficiency, foreign ownership rights, visa quotas, and banking success in the UAE. ANK Global guides local and international entrepreneurs through every step of commercial incorporation.\n\nWe coordinate trade name reservations, initial approvals, Memorandum and Articles of Association (MOA) drafting, Ejari commercial leasing, and trade license issuance across mainland Department of Economy and Tourism (DET) and more than 40 premier UAE Free Zones.',
    features: [
      'Mainland (DET / DED) Company Incorporation (100% Foreign Ownership)',
      'UAE Free Zone Licensing (DMCC, DIFC, IFZA, DAFZA, Meydan, Shams)',
      'Offshore Entity Formation (JAFZA Offshore, RAK ICC)',
      'Memorandum & Articles of Association (MOA) Drafting & Notarization',
      'Ejari / Office Lease Assistance & Virtual Office Solutions',
      'Tax-Optimized Corporate Structuring for UAE Corporate Tax'
    ],
    deliverables: [
      'Official Commercial Trade License',
      'Memorandum of Association & Chamber of Commerce Certificate',
      'Company Establishment Card & Official Stamp',
      'Commercial Lease Registry (Ejari Certificate)'
    ],
    faqs: [
      {
        question: 'Can foreigners own 100% of a mainland UAE company?',
        answer: 'Yes. Under the amended UAE Commercial Companies Law, 100% foreign ownership is permitted across more than 1,000 commercial and industrial activities without requiring a local Emirati sponsor.'
      },
      {
        question: 'Which is better: Dubai Mainland or Free Zone?',
        answer: 'Mainland licenses allow you to trade freely anywhere across the UAE and work directly on government tenders. Free Zones offer 100% customs duty exemptions within the zone and streamlined digital licensing, making them ideal for international consultancies, holding companies, and digital trading.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'UAE Company Formation & Business Setup Dubai | ANK Global',
    metaDescription: 'Setup your business in Dubai Mainland & Free Zones with ANK Global. 100% foreign ownership, trade licensing, MOA drafting, and fast-track company registration.',
  },
  {
    id: 's12',
    slug: 'corporate-bank-account-opening',
    title: 'Corporate Bank Account Opening Assistance',
    category: 'Business Setup & Tech',
    shortDescription: 'Strategic banking partner introductions, complete compliance dossier compilation, and fast-track corporate bank account opening across leading UAE tier-1 banks.',
    fullDescription: 'Opening a corporate bank account in the UAE is one of the most critical and scrutinized milestones for any newly incorporated mainland or Free Zone enterprise. Due to strict Central Bank of the UAE regulations and stringent Anti-Money Laundering (AML) standards, banks demand extensive KYC documentation, verified source of funds, business plans, and proof of commercial substance.\n\nANK Global bridges the gap between your enterprise and premier UAE financial institutions. Our dedicated corporate banking advisory team prepares institutional-grade banking dossiers, formats audited statements, verifies counterparties, and liaises directly with senior relationship managers across Emirates NBD, Mashreq, Abu Dhabi Commercial Bank (ADCB), First Abu Dhabi Bank (FAB), Wio Bank, and RAKBANK.',
    features: [
      'Pre-evaluation of corporate structure, UBOs, and jurisdictional banking risk',
      'Compilation of comprehensive KYC dossier and commercial profile',
      'Detailed business plan drafting highlighting trade flows and counterparties',
      'Direct introductions to senior relationship managers at Tier-1 UAE banks',
      'Assistance with digital corporate banking platforms (Wio, Mashreq NeoBiz)',
      'Ongoing compliance support for Central Bank periodic KYC reviews'
    ],
    deliverables: [
      'Bank-Ready Institutional Dossier & Business Plan',
      'Submitted Bank Application with Confirmed Tracking Reference',
      'Active Multi-Currency Corporate IBAN Account (AED, USD, EUR, GBP)',
      'Corporate Online Banking Credentials and Token Setup Support'
    ],
    faqs: [
      {
        question: 'How long does it take to open a UAE corporate bank account?',
        answer: 'With a complete, pre-vetted dossier prepared by ANK Global, account approvals typically range from 2 to 4 weeks depending on the banking institution and business activity.'
      },
      {
        question: 'Can foreign non-residents open a UAE corporate bank account?',
        answer: 'Yes, foreign shareholders can open a corporate bank account provided the UAE company is legitimately incorporated, valid trade licenses are presented, and commercial substance or residency is demonstrated.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'Corporate Bank Account Opening in Dubai UAE | ANK Global',
    metaDescription: 'Fast-track corporate bank account opening in UAE with ANK Global. Tier-1 banks, complete KYC dossiers, multi-currency accounts, and senior banker introductions.',
  },
  {
    id: 's13',
    slug: 'pro-services-uae',
    title: 'PRO Services & Corporate Relations in UAE',
    category: 'Business Setup & Tech',
    shortDescription: 'Government liaison, investor and employee visa processing, Emirates ID, medical clearance, trade license renewals, and ministerial regulatory compliance.',
    fullDescription: 'Navigating governmental documentation, labor quotas, immigration requirements, and municipal approvals can consume vital operational hours. ANK Global’s dedicated Corporate Relations and Public Relations Officer (PRO) team handles all administrative formalities directly with UAE government departments.\n\nFrom investor residency visas and Golden Visas to Ministry of Human Resources & Emiratisation (MOHRE) compliance, we ensure your business maintains uninterrupted legal standing.',
    features: [
      'Investor & Partner Visa Processing (including Golden Visa assistance)',
      'Employee Employment Visa, Medical Typing & Emirates ID Biometrics',
      'Ministry of Human Resources (MOHRE) Quota & Labor Card Approvals',
      'Commercial License Annual Renewals & Activity Amendments',
      'Tenancy Contract Registration (Ejari) & Municipal Approvals',
      'Document Attestation, Legal Translation & Power of Attorney (POA)'
    ],
    deliverables: [
      'Approved Residency Visas & Emirates ID Cards',
      'Completed MOHRE Labor Quotas and Work Permits',
      'Annual Commercial License Renewal Certificate',
      'Attested Corporate Documents'
    ],
    faqs: [
      {
        question: 'How long does a UAE investor visa take to process?',
        answer: 'Standard investor visa processing typically takes 5 to 7 business days following entry permit issuance and completion of medical fitness testing and biometrics.'
      },
      {
        question: 'What is required for a UAE 10-Year Golden Visa?',
        answer: 'Real estate investment of at least AED 2 million, specialized professional talent, entrepreneurs with qualified business projects, or high-income executive professionals meeting salary thresholds.'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'Corporate PRO Services & Visa Assistance Dubai | ANK Global',
    metaDescription: 'Reliable corporate PRO services in Dubai. Investor visas, employee visas, Golden Visa consultation, corporate bank accounts, and trade license renewals.',
  },
  {
    id: 's14',
    slug: 'erp-solutions',
    title: 'ERP Software Solutions & Implementation',
    category: 'Business Setup & Tech',
    shortDescription: 'Bespoke ERP selection, implementation, chart of accounts customization, and integration of Zoho Books, Odoo, SAP Business One, and custom accounting databases.',
    fullDescription: 'Modern accounting and auditing standards require integrated Enterprise Resource Planning (ERP) systems that unify inventory, invoicing, CRM, and financial accounting while remaining fully compliant with UAE VAT and Corporate Tax electronic records rules.\n\nANK Global’s certified technology consultants specialize in Zoho Books, Odoo ERP, and SAP implementations, designing customized charts of accounts, configuring tax-compliant invoicing templates, and migrating legacy financial records with zero data loss.',
    features: [
      'ERP Needs Assessment & System Selection (Zoho Books, Odoo, SAP)',
      'Custom Chart of Accounts Architecture aligned with IFRS and UAE Tax',
      'Automated Electronic Invoicing compliant with FTA E-Invoicing Mandate',
      'Inventory Management & Supply Chain Workflow Automation',
      'Staff Training & Standard Operating Procedures Documentation',
      'Legacy Data Migration & Historical Balance Reconciliation'
    ],
    deliverables: [
      'Configured & Tested Enterprise ERP Environment',
      'Standard Operating Manual for Financial & Operational Modules',
      'Migrated Historical Financial Data with Balance Reconciliation',
      'FTA E-Invoicing Compliant Billing Templates'
    ],
    faqs: [
      {
        question: 'Which ERP systems are recommended for UAE SMEs?',
        answer: 'For UAE SMEs, Zoho Books and Odoo ERP provide excellent compliance with FTA tax requirements, cost-effectiveness, and rapid implementation timelines. For larger trading and manufacturing entities, SAP Business One is ideal.'
      },
      {
        question: 'Will ANK Global train our in-house staff on the new ERP?',
        answer: 'Yes. We provide complete hands-on training for your accountants, sales team, and management, accompanied by customized step-by-step Standard Operating Procedures (SOPs).'
      }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
    metaTitle: 'ERP Software Solutions & Accounting Integration Dubai | ANK Global',
    metaDescription: 'ERP implementation and accounting software integration in UAE. Zoho, Odoo, SAP setup with FTA compliant VAT and Corporate Tax workflows.',
  },
];

export const FALLBACK_ARTICLES = [
  {
    id: 'a0',
    slug: 'uae-e-invoicing-mandatory-deadlines-2027',
    title: 'UAE E-Invoicing Becomes Mandatory in 2027: Deadlines, Penalties and Next Steps',
    excerpt: 'E-invoicing goes live on 1 January 2027 for businesses with revenue of AED 50M or more, and on 1 July 2027 for everyone else. Here is what changes and what to do now.',
    content: `The UAE is moving from PDF and paper invoices to a national e-invoicing system run by the Ministry of Finance and the Federal Tax Authority (FTA). Ministerial Decisions No. 243 and No. 244 of 2025 set out who is covered and when. Ministerial Decision No. 66 of 2026 later changed one of the deadlines.

### What is changing
Invoices will no longer be sent as PDF files or on paper. Each invoice is created in a structured electronic format and exchanged through an **Accredited Service Provider (ASP)**. The ASP checks the invoice, delivers it to your customer's provider and reports the data to the FTA. The system follows the Peppol-based "5-corner" model.

### Who must comply
The system covers business-to-business (B2B) and business-to-government (B2G) transactions by persons doing business in the UAE. Business-to-consumer (B2C) invoices are not covered in the current phase.

### Key deadlines
- **Revenue of AED 50 million or more:** appoint an ASP by 30 October 2026 (now passed) and go live on **1 January 2027**.
- **Revenue below AED 50 million:** appoint an ASP by **31 March 2027** and go live on **1 July 2027**.
- **Government entities:** appoint an ASP by 31 March 2027 and go live on **1 October 2027**.

A pilot with selected taxpayers started on 1 July 2026, and businesses may also join voluntarily before their deadline.

### Penalties for non-compliance
Under Cabinet Decision No. 173 of 2026, announced by the Ministry of Finance on 30 October 2026, failing to implement e-invoicing or appoint an ASP on time carries a fine of **AED 5,000**, plus AED 5,000 for each month the failure continues, up to **AED 50,000** in any 12-month period. Failing to issue or send an e-invoice or e-credit note on time costs AED 100 per document, up to AED 5,000 a month.

### Five steps to take now
1. **Confirm your revenue band.** It decides your deadline.
2. **Review your invoice data:** customer TRNs, item descriptions and VAT treatment.
3. **Choose an Accredited Service Provider** from the list published by the Ministry of Finance.
4. **Connect your accounting or ERP system** (Zoho Books, Odoo, SAP, Tally and others) and test it.
5. **Train your finance team** and send test invoices before go-live.

### How ANK Global can help
We handle the whole move: readiness check, ASP selection and onboarding, system integration and team training. Book a consultation to confirm your deadline and get a clear plan.

_This article reflects the rules in force on 12 December 2026. Always check the latest Ministry of Finance and FTA guidance before acting._`,
    category: 'Taxation Insights',
    tags: ['E-Invoicing', 'FTA', 'VAT', 'Compliance Deadlines'],
    coverImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    authorName: 'ANK Global Tax Team',
    readTimeMinutes: 5,
    publishedAt: '2026-12-12T00:00:00.000Z',
    metaTitle: 'UAE E-Invoicing Deadlines 2027: Who, When & Penalties | ANK Global',
    metaDescription: 'UAE e-invoicing is mandatory from 1 January 2027 (revenue AED 50M+) and 1 July 2027 (below AED 50M). Deadlines, AED 50,000 penalty cap and steps to prepare.',
  },
  {
    id: 'a1',
    slug: 'how-the-uae-is-empowering-women-through-new-policies',
    title: 'How the UAE is Empowering Women through New Policies',
    excerpt: 'Exploring national initiatives, corporate governance reforms, and executive board participation shaping the UAE modern business environment.',
    content: `The United Arab Emirates continues to lead regional innovation and inclusive economic reform. Among the most strategic assets of the nation are its people and visionary leaders who foster gender diversity in commercial and governmental spheres.

Recent corporate governance directives from the Securities and Commodities Authority (SCA) requiring publicly listed companies to appoint female representation to their boards of directors signal a mature, globally competitive economic environment.

At ANK Global, we support growing businesses in building transparent governance structures, equal opportunity frameworks, and standard operating procedures that reflect international best practices. Empowering talent directly accelerates enterprise productivity, innovation, and long-term sustainability.`,
    category: 'Corporate Governance',
    tags: ['UAE Policies', 'Corporate Governance', 'Business Strategy'],
    coverImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
    authorName: 'ANK Global Research Team',
    readTimeMinutes: 4,
    publishedAt: '2024-03-08T00:00:00.000Z',
    metaTitle: 'How the UAE Empowers Women Through New Policies | ANK Global',
    metaDescription: 'Analysis of UAE policies empowering women in business, corporate governance reforms, and executive leadership impact across Dubai and the Emirates.',
  },
  {
    id: 'a2',
    slug: 'uae-corporate-tax-9-percent-complete-guide',
    title: 'UAE Corporate Tax at 9%: Complete Compliance & Small Business Relief Guide',
    excerpt: 'Everything UAE businesses need to know regarding taxable net profit calculation, Qualifying Free Zone Person conditions, and the AED 3M revenue relief threshold.',
    content: `Federal Decree-Law No. 47 of 2022 on the Taxation of Corporations and Businesses has reshaped commercial operations in the United Arab Emirates. With a headline statutory rate of 9% for taxable income exceeding AED 375,000, all businesses must adhere to disciplined financial accounting.

### 1. Key Deadlines and Filing Obligations
Regardless of whether a company expects to owe tax, every registered business must obtain a Corporate Tax Registration Number (TRN) from the FTA and submit an annual declaration within 9 months following the close of its tax year.

### 2. Small Business Relief (SBR)
To encourage small businesses and startups, Ministerial Decision No. 73 of 2023 allows resident taxable persons with gross revenue not exceeding AED 3,000,000 in any relevant tax period to elect for Small Business Relief. Under this election, the business is treated as having no taxable income for that period, significantly reducing compliance costs.

### 3. Free Zone Entities & Qualifying Income
Free Zone companies can enjoy a 0% tax rate on 'Qualifying Income' provided they maintain adequate substance in the Free Zone, derive income from Qualifying Activities, adhere to transfer pricing rules, and refrain from making an election to be subject to the normal 9% regime.

Contact ANK Global for a formal Corporate Tax Readiness Assessment tailored to your corporate structure.`,
    category: 'Taxation Insights',
    tags: ['Corporate Tax', 'UAE Law', 'Small Business Relief', 'Free Zones'],
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    authorName: 'Naffar Hussain, ACA',
    readTimeMinutes: 7,
    publishedAt: '2025-01-15T00:00:00.000Z',
    metaTitle: 'UAE Corporate Tax 9% Guide & Small Business Relief | ANK Global',
    metaDescription: 'Detailed breakdown of UAE Corporate Tax rules, 9% threshold, Small Business Relief under AED 3M, and Free Zone QFZP conditions.',
  },
  {
    id: 'a3',
    slug: 'dmcc-difc-statutory-audit-deadlines-compliance',
    title: 'DMCC & DIFC Statutory Audit Requirements: A Checklist for License Renewals',
    excerpt: 'Understand approved auditor lists, submission deadlines, and common financial reporting oversights when preparing annual audited accounts.',
    content: `Major UAE Free Zone jurisdictions, including the Dubai Multi Commodities Centre (DMCC) and Dubai International Financial Centre (DIFC), require member companies to submit annual audited financial statements prepared by accredited, approved audit firms.

### Common Audit Pitfalls for Free Zone Entities
1. **Unreconciled Intercompany Balances:** Failure to maintain formal loan agreements or transfer pricing documentation for shareholder loans.
2. **Fixed Asset Verification Deficits:** Discrepancies between the physical asset registry and the balance sheet carrying value.
3. **Revenue Recognition Inconsistencies:** Not aligning milestone billing with IFRS 15 principles.

Partnering with ANK Global ensures your audit is conducted with minimal operational disruption and full compliance with both Free Zone Authority timelines and UAE Federal regulations.`,
    category: 'Audit & Assurance',
    tags: ['Audit', 'DMCC', 'DIFC', 'License Renewal', 'IFRS'],
    coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    authorName: 'Muhammad Awais Memon, ACA',
    readTimeMinutes: 6,
    publishedAt: '2025-02-20T00:00:00.000Z',
    metaTitle: 'DMCC & DIFC Statutory Audit Checklist & Deadlines | ANK Global',
    metaDescription: 'Essential guide to DMCC and DIFC statutory audit compliance, approved auditor requirements, and avoid license renewal delays in Dubai.',
  },
];

export const FALLBACK_TEAM = [
  {
    id: 't1',
    name: 'Naffar Hussain, ACA, APFA',
    role: 'Chief Executive Officer & Managing Partner',
    qualification: 'Associate Chartered Accountant (ACA - ICAP), APFA',
    bio: 'Over 12+ years of senior executive experience in statutory audit, UAE Corporate Tax (9%), VAT compliance, and corporate financial advisory. Qualified Chartered Accountant from the Institute of Chartered Accountants of Pakistan (ICAP) and active leader within the ICAP UAE Chapter. Specializes in Federal Tax Authority (FTA) representation, corporate restructurings, IFRS assurance, and E-Invoicing ASP onboarding. Founder of the Professional Development Club (PDC), mentoring corporate finance leadership across the GCC.',
    photoUrl: '/images/team/naffar-hussain.jpg',
    linkedinUrl: 'https://www.linkedin.com/in/naffar-hussain-aca-apfa-b515ab64/',
    email: 'info@ankglobal.co',
    phone: '+971 58 583 4614',
    specialties: ['UAE Corporate Tax (9%)', 'FTA Compliance & Audits', 'E-Invoicing Integration', 'IFRS Assurance'],
  },
  {
    id: 't2',
    name: 'Muhammad Ashfaq',
    role: 'Partner – Corporate Structuring & Global Expansion',
    qualification: 'Corporate Strategist & International Expansion Specialist',
    bio: 'Senior partner steering ANK Global\'s cross-border operations, commercial licensing, and international entity structuring across the UAE, Oman, Saudi Arabia (KSA), and Europe (Portugal). With over 13+ years of professional corporate experience and 5.5+ years as Managing Partner, he regularly advises multinational enterprises and founders on Free Zone versus Mainland regulatory frameworks, banking dossiers, and international tax optimization.',
    photoUrl: '/images/team/muhammad-ashfaq.jpg',
    linkedinUrl: 'https://www.linkedin.com/in/muhammad-ashfaq-ank/',
    email: 'info@ankglobal.co',
    phone: '+971 55 213 8281',
    specialties: ['Cross-Border Expansion', 'UAE & GCC Business Setup', 'Corporate Banking Dossiers', 'Free Zone & Mainland Licensing'],
  },
  {
    id: 't3',
    name: 'Muhammad Awais Memon, ACA',
    role: 'Senior Manager – Audit & Assurance',
    qualification: 'Associate Chartered Accountant (ACA - ICAP Member No. 10455)',
    bio: 'Qualified Chartered Accountant with over 10+ years of rigorous audit, financial reporting, and assurance expertise. Directs statutory external audits, internal financial controls, and risk assurance engagements under International Standards on Auditing (ISA) and IFRS frameworks for DMCC, DIFC, JAFZA, and mainland DED entities across the United Arab Emirates.',
    photoUrl: '/images/team/muhammad-awais-memon.jpg',
    linkedinUrl: 'https://www.linkedin.com/in/muhammad-awais-memon/',
    email: 'info@ankglobal.co',
    phone: '+971 55 213 8281',
    specialties: ['Statutory Financial Audits', 'IFRS Reporting', 'DMCC & DIFC Compliance', 'Internal Control Reviews'],
  },
  {
    id: 't4',
    name: 'Muhammad Kamran Shafi',
    role: 'Director – Internal Audit, Risk & Control Strategy',
    qualification: 'Fellow Chartered Accountant (ICAP Member No. 4797)',
    bio: 'Solution-driven, business and technology-savvy control and audit strategist with 20+ years of senior executive experience. Specializes in corporate governance, risk assessment, internal audit architecture, IT audit frameworks, and financial control transformations across the UAE, GCC, and regional enterprises.',
    photoUrl: '/images/team/muhammad-kamran-shafi.jpg',
    linkedinUrl: 'https://www.linkedin.com/in/muhammad-kamran-shafi-6961a452/',
    email: 'info@ankglobal.co',
    phone: '+971 55 213 8281',
    specialties: ['Internal Audit Architecture', 'Risk Assessment & Governance', 'Internal Financial Controls', 'Systems & Tech Audits'],
  },
  {
    id: 't5',
    name: 'Muhammad Akhtar, ACCA, CA (F)',
    role: 'Senior Manager – Tax & Corporate Compliance',
    qualification: 'ACCA Member, Chartered Accountant Finalist (ICAP)',
    bio: 'Highly accomplished taxation and corporate compliance specialist with extensive track record in Federal Tax Authority (FTA) compliance, VAT return filings in EmaraTax, tax invoice validations, and Corporate Tax (9%) registrations. Leads complex VAT health checks, corporate tax planning, and statutory tax filings for high-volume trading and service groups.',
    photoUrl: '/images/team/muhammad-akhtar.jpg',
    linkedinUrl: 'https://www.linkedin.com/in/muhammad-akhtar-acca-ca-f-49642563/',
    email: 'info@ankglobal.co',
    phone: '+971 55 213 8281',
    specialties: ['EmaraTax VAT Filings', 'UAE Corporate Tax (9%)', 'FTA Compliance Health Checks', 'Corporate Tax Registration'],
  },
  {
    id: 't6',
    name: 'Mazhar Bashir, ACCA',
    role: 'Senior Accountant & Tax Consultant',
    qualification: 'Association of Chartered Certified Accountants (ACCA)',
    bio: 'Senior finance and tax professional with 13+ years of comprehensive experience across treasury, financial accounting, VAT & Excise tax advisory, and management consulting. Specializes in statutory bookkeeping, EmaraTax filings, VAT health checks, inventory & fixed asset management, and IFRS accounting conversions.',
    photoUrl: '/images/team/mazhar-bashir.jpg',
    linkedinUrl: 'https://www.linkedin.com/in/mazharacca/',
    email: 'mazhar.bashir1@outlook.com',
    phone: '+971 52 495 5707',
    specialties: ['VAT & Excise Advisory', 'EmaraTax Return Filing', 'Accounting & Bookkeeping', 'IFRS Conversion & Advisory'],
  },
];
