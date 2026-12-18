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
    summary: 'Agents, RAG and the occasional reality check.',
  },
  {
    years: '2024 — 2025',
    title: 'Career break',
    org: '',
    location: '',
    summary: 'Life, without the 9-5.',
  },
  {
    years: '2023 — 2024',
    title: 'Senior product manager',
    org: 'Visa',
    location: 'UK',
    summary:
      'Teaching AI to catch fraud on <a href="https://corporate.visa.com/en/products/visa-protect-a2a-payments.html">real-time payment networks</a>.',
  },
  {
    years: '2019 — 2022',
    title: 'Senior data science manager',
    org: 'NewDay',
    location: 'UK',
    summary: 'Training machines to make accurate credit decisions at scale.',
  },
  {
    years: '2017 — 2019',
    title: 'Senior consultant → data science manager',
    org: 'Deloitte',
    location: 'UK',
    summary:
      'Automating financial compliance with ML and ' +
      '<a href="https://aws.amazon.com/blogs/apn/unlocking-the-value-of-your-contact-center-data-with-truevoice-speech-analytics-from-deloitte/">NLP</a>.',
  },
  {
    years: '2016 — 2017',
    title: 'Data scientist',
    org: 'Pirelli',
    location: 'Italy',
    summary: 'Predicting how many tyres the world needs, and how to avoid factory waste.',
  },
  {
    years: '2014 — 2015',
    title: 'Early career',
    org: '',
    location: 'Italy',
    summary: 'Start-up life at KPI6, sifting through social media with ML; before that, freelance web developer.',
  },
  {
    years: '2011 — 2014',
    title: 'PhD student, computational behavioural psychology',
    org: 'University of Trento / Fondazione Bruno Kessler',
    location: 'Italy',
    summary:
      'Three years of research and sleep deprivation. Left without writing up the thesis. ' +
      'Preceded by an MSc in Cognitive Science and a BA in Philosophy of Science.',
  },
];
