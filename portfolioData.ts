export interface MetricStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  domain: string;
  title: string;
  context: string;
  action: string;
  impact: string;
  deliverables: string[];
  protocols: string[];
  outcomeMetric: string;
}

export interface ExperienceRole {
  id: string;
  role: string;
  company: string;
  period: string;
  domain: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: {
    name: string;
    appliedAt: string;
  }[];
}

export interface Endorsement {
  id: string;
  name: string;
  title: string;
  context: string;
  quote: string;
}

export const HERO_PORTRAIT_URL = './assets/aistudio/image_6f8b4dda.png';

export const METRIC_STATS: MetricStat[] = [
  {
    id: 'years',
    value: '10+ Years',
    label: 'Global CX & Technical Support Leadership',
    detail: 'Continuous frontline, tier-2 escalation, and advisory execution since 2014.',
  },
  {
    id: 'brands',
    value: '7+ Global Brands',
    label: 'Hospitality, E-Commerce, Healthcare & Telecom',
    detail: 'Cross-industry fluency across TDCX, Amazon, Wipro, Concentrix, and Teleperformance.',
  },
  {
    id: 'risk',
    value: 'High-Stakes',
    label: 'Financial Risk & Property Claims Resolution',
    detail: 'Evidence-led dispute adjudication and policy-aligned settlement decisions.',
  },
  {
    id: 'fcr',
    value: 'FCR & CSAT',
    label: 'Consistent Top-Tier Resolution & Retention Metrics',
    detail: 'Sustained first-contact resolution through structured diagnostics and calm de-escalation.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'hospitality-claims',
    index: '01',
    domain: 'Hospitality · Financial Risk',
    title: 'Hospitality Risk & High-Value Claims Resolution',
    context: 'Global short-term rental platform escalations (TDCX Philippines).',
    action:
      'Evaluated complex property damage claims and multi-party financial disputes using strict policy analysis and evidence verification.',
    impact:
      'Executed balanced, policy-aligned payout decisions that protected platform integrity while preserving host and guest retention.',
    deliverables: [
      'Forensic review of photo/invoice documentation and booking timelines',
      'Multi-party mediation between property owners and international guests',
      'Audit-ready rationale logs aligned with global platform trust policies',
    ],
    protocols: [
      'Property Damage Assessment',
      'Multi-Party Dispute Mediation',
      'Policy-Aligned Payouts',
    ],
    outcomeMetric: 'Protected platform trust while sustaining host & guest retention',
  },
  {
    id: 'host-advisory',
    index: '02',
    domain: 'Conversion Advisory · Hospitality',
    title: 'Host Listing Optimization & Conversion Advisory',
    context: 'Helping property hosts stand out in competitive travel markets.',
    action:
      'Conducted tailored consultations on listing presentation, accurate copywriting, guest communication workflows, and search visibility.',
    impact: 'Elevated booking appeal and reduced pre-arrival guest friction.',
    deliverables: [
      'One-on-one listing audits covering imagery order, amenities, and clarity',
      'Pre-arrival communication templates to prevent expectation mismatches',
      'Search discovery guidance using map filters and flexible date windows',
    ],
    protocols: [
      'Listing Presentation Audit',
      'Guest Workflow Engineering',
      'Search Visibility Strategy',
    ],
    outcomeMetric: 'Higher conversion readiness and fewer pre-check-in escalations',
  },
  {
    id: 'technical-diagnostics',
    index: '03',
    domain: 'Hardware · Network Diagnostics',
    title: 'Multi-Domain Technical Diagnostics & Workflow Support',
    context:
      'Hardware, smart devices (Fire TV, Kindle, Fire Tablet), and broadband network troubleshooting across Amazon, Teleperformance, and Sykes.',
    action:
      'Guided non-technical users through structured step-by-step hardware, router, and OS diagnostics while identifying consultative upgrade opportunities.',
    impact:
      'Maximized First-Contact Resolution (FCR) and sustained high CSAT during peak volume shifts.',
    deliverables: [
      'Step-by-step isolation of Wi-Fi gateway, modem, and line-level faults',
      'Device-level firmware, account sync, and OS troubleshooting for smart consumer hardware',
      'Consultative warranty, protection plan, and bandwidth tier recommendations',
    ],
    protocols: [
      'Broadband & Router Isolation',
      'Consumer Device Diagnostics',
      'Consultative Retention',
    ],
    outcomeMetric: 'Consistent top-quartile FCR & CSAT under peak shift volume',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceRole[] = [
  {
    id: 'tdcx',
    role: 'Support Ambassador',
    company: 'TDCX Philippines',
    period: 'June 2024 – August 2026',
    domain: 'Global Hospitality Operations',
    highlights: [
      'Host consultation & listing optimization to boost booking appeal and guest communication.',
      'Financial risk & property damage claims assessment with policy-aligned payout decisions.',
      'Strategic guest search guidance using expanded filters, map views, and flexible dates.',
    ],
  },
  {
    id: 'amazon',
    role: 'Customer Service & Technical Support Associate',
    company: 'Amazon',
    period: 'June 2023 – March 2024',
    domain: 'Global E-Commerce & Consumer Hardware',
    highlights: [
      'High-volume order fulfillment, logistics tracking, refunds, and account resolution.',
      'Step-by-step hardware and software diagnostics for Fire TV, Fire Tablets, and Kindle devices.',
    ],
  },
  {
    id: 'xignix',
    role: 'Customer Service & Technical Support Associate',
    company: 'Xignix Digital Solution',
    period: 'March 2022 – February 2023',
    domain: 'Escalations & Dispute Resolution',
    highlights: [
      'Assisted customers with order inquiries, order tracking, and delivery follow-ups.',
      'Provided technical support and troubleshooting for RV camera systems and parking sensors.',
      'Guided customers through product setup, installation, and basic troubleshooting procedures.',
      'Resolved product-related concerns by identifying issues and providing effective solutions.',
      'Delivered professional customer support while ensuring customer satisfaction and product understanding.',
    ],
  },
  {
    id: 'wipro',
    role: 'Customer Service Representative',
    company: 'Wipro',
    period: 'November 2020 – March 2022',
    domain: 'Healthcare Operations & Prior Authorization',
    highlights: [
      'Dual-stakeholder liaison for health plan members and healthcare providers on benefits, deductibles, and claims.',
      'Managed end-to-end prior authorization workflows for specialized treatments and diagnostics.',
    ],
  },
  {
    id: 'concentrix',
    role: 'Customer Service & Technical Support Associate',
    company: 'Concentrix',
    period: 'February 2019 – January 2020',
    domain: 'Mobile Telecommunications',
    highlights: [
      'Mobile account/billing resolution, smartphone OS/connectivity troubleshooting, and consultative plan upgrades.',
    ],
  },
  {
    id: 'sykes',
    role: 'Customer Service & Technical Support Associate',
    company: 'Sykes Asia',
    period: 'March 2018 – October 2018',
    domain: 'Broadband & Device Protection',
    highlights: [
      'Broadband account management, modem/router/Wi-Fi diagnostics, and consultative computer insurance/warranty upselling.',
    ],
  },
  {
    id: 'teletech',
    role: 'Customer Service Representative',
    company: 'Teletech',
    period: 'December 2017 – March 2018',
    domain: 'Mobile Telecom & Retention',
    highlights: [
      'Mobile billing precision, FCR optimization, and usage-based plan recommendations.',
    ],
  },
  {
    id: 'teleperformance',
    role: 'Customer Service & Technical Support Associate',
    company: 'Teleperformance',
    period: 'September 2014 – December 2017',
    domain: 'Broadband Networking & Billing',
    highlights: [
      'Broadband gateway/network line diagnostics, billing dispute resolution, and strategic package upselling.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'escalation-risk',
    title: 'Escalation & Risk Operations',
    subtitle: 'Policy judgment & high-pressure resolution',
    skills: [
      {
        name: 'High-Stakes Conflict Resolution',
        appliedAt: 'TDCX Philippines · Xignix Digital Solution',
      },
      {
        name: 'Financial Claims & Payout Assessment',
        appliedAt: 'TDCX Philippines · Xignix Digital Solution',
      },
      {
        name: 'Policy Enforcement',
        appliedAt: 'TDCX Philippines · Amazon · Wipro',
      },
      {
        name: 'Prior Authorization Workflows',
        appliedAt: 'Wipro Healthcare Operations',
      },
      {
        name: 'Quality & Compliance',
        appliedAt: 'All 8 Enterprise Operations Roles (2014–2026)',
      },
    ],
  },
  {
    id: 'technical-diagnostics',
    title: 'Technical & Hardware Diagnostics',
    subtitle: 'Structured root-cause isolation',
    skills: [
      {
        name: 'Broadband & Wi-Fi Networking (Routers/Modems)',
        appliedAt: 'Teleperformance · Sykes Asia',
      },
      {
        name: 'Smart Consumer Devices (Fire TV, Kindle, Tablets)',
        appliedAt: 'Amazon Technical Support',
      },
      {
        name: 'Mobile OS & Connectivity Troubleshooting',
        appliedAt: 'Concentrix · Teletech',
      },
      {
        name: 'Remote Access & System Diagnostics',
        appliedAt: 'Amazon · Sykes Asia · Teleperformance',
      },
    ],
  },
  {
    id: 'growth-communication',
    title: 'Customer Growth & Communication',
    subtitle: 'Retention & empathetic advisory',
    skills: [
      {
        name: 'Consultative Upselling & Retention',
        appliedAt: 'Concentrix · Sykes Asia · Teleperformance · Teletech',
      },
      {
        name: 'Host & Client Advisory',
        appliedAt: 'TDCX Philippines',
      },
      {
        name: 'First-Contact Resolution (FCR)',
        appliedAt: 'Teletech · Amazon · Teleperformance',
      },
      {
        name: 'Active Listening & De-escalation',
        appliedAt: 'TDCX · Xignix · Wipro · Amazon',
      },
      {
        name: 'Multi-Channel CRM & Ticketing Systems',
        appliedAt: 'Enterprise CRM & Omnichannel Tooling (10+ Years)',
      },
    ],
  },
];

export const ENDORSEMENTS: Endorsement[] = [
  {
    id: 'olaivar',
    name: 'Jayson Rey Olaivar',
    title: 'Customer Education Lead',
    context: 'Operational Training & Customer Enablement',
    quote:
      'John pairs deep policy mastery with a rare talent for translating complex technical and platform workflows into calm, clear guidance that empowers both customers and peers.',
  },
  {
    id: 'albite',
    name: 'Aljune Albite',
    title: 'Resolution 2 Supervisor',
    context: 'Tier-2 Escalations & High-Risk Mediation',
    quote:
      'During critical Resolution 2 escalations, John consistently maintains composure, weighs financial and policy evidence objectively, and delivers fair outcomes without sacrificing customer trust.',
  },
  {
    id: 'guden',
    name: 'Joel Guden',
    title: 'Resolution 2 Supervisor',
    context: 'Complex Claims & Quality Governance',
    quote:
      'Reliable under intense shift pressure, John handles sensitive host-guest disputes and multi-layered claims with analytical rigor, sound judgment, and unwavering professionalism.',
  },
];

export const CONTACT_INFO = {
  email: 'johnrudzjulayco@gmail.com',
  phone: '+63 991 219 1510',
  location: 'Talisay City, Cebu, Philippines (Available for Global Remote Shifts)',
};
