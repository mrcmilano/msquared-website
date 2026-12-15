// Career timeline for /about/. Newest first.
export interface TimelineEntry {
  years: string;
  title: string;
  org: string;
  location: string;
  /** Rendered as HTML (set:html in about.astro), so inline <a> is allowed. */
  summary?: string;
}

export const timeline: TimelineEntry[] = [
  {
    years: '2025 — now',
    title: 'AI consultant',
    org: 'Self-employed',
    location: 'Italy',
    summary:
      'Hands-on with agentic systems: AI transformation advisory for SMEs and independent professionals, ' +
      'agentic workflows for journalistic work, and a local-first agentic RAG system for legal practitioners ' +
      '(open-source release planned for Q1 2027).',
  },
  {
    years: '2024 — 2025',
    title: 'Career break',
    org: '',
    location: '',
  },
  {
    years: '2023 — 2024',
    title: 'Senior product manager',
    org: 'Visa',
    location: 'UK',
    summary:
      'Product manager for the AI scoring model in <a href="https://corporate.visa.com/en/products/visa-protect-a2a-payments.html">Visa Protect for A2A</a>, ' +
      'Visa\'s first global fraud-detection solution for real-time payments. Took it from MVP ' +
      'to live scoring on Argentina\'s real-time payments network in 9 months.',
  },
  {
    years: '2019 — 2022',
    title: 'Senior data science manager',
    org: 'NewDay',
    location: 'UK',
    summary:
      'Product owner for credit risk and fraud detection models. Managed the migration from legacy scorecards ' +
      'to cloud-based machine learning models.',
  },
  {
    years: '2017 — 2019',
    title: 'Senior consultant → data science manager',
    org: 'Deloitte',
    location: 'UK',
    summary:
      'Built NLP models for regulatory compliance monitoring, then managed the NLP R&D team behind ' +
      '<a href="https://aws.amazon.com/blogs/apn/unlocking-the-value-of-your-contact-center-data-with-truevoice-speech-analytics-from-deloitte/">TrueVoice</a>.',
  },
  {
    years: '2016 — 2017',
    title: 'Data scientist',
    org: 'Pirelli',
    location: 'Italy',
    summary:
      'Built the ETL pipelines for demand forecasting and real-time analytics across 150 markets, ' +
      'and prototyped predictive-maintenance algorithms for factory-floor alerts.',
  },
  {
    years: '2014 — 2015',
    title: 'Early career',
    org: '',
    location: 'Italy',
    summary: 'Data scientist at KPI6, a social media analytics platform; before that, freelance web developer.',
  },
  {
    years: '2011 — 2014',
    title: 'Doctoral programme, computational behavioural psychology',
    org: 'University of Trento / Fondazione Bruno Kessler',
    location: 'Italy',
    summary:
      'Preceded by an MSc in Cognitive Science and a BA in Philosophy of Science.',
  },
];
