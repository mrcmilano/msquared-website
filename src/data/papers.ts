// Reading log for /papers/.
//
// HOW TO ADD A PAPER
// Copy this into the `papers` array below, inside its status block:
//
//   {
//     title: 'Paper title',
//     url: 'https://arxiv.org/abs/XXXX.XXXXX',   // prefer the abstract page over the PDF
//     status: 'queued',                           // 'reading' | 'queued' | 'read'
//   },
//
// That's all that's required. Optional extras, add any or none:
//   authors: 'Surname et al.',   year: 2024,   tags: ['reasoning'],   // tags: see TAGS below
//   kind: 'blog',                // 'paper' (default, not shown) | 'blog' | 'guide' | 'tutorial'
//   takeaway: 'One line in your own words.',   rating: 4,   // 1-5
//
// Order within a status block is the order shown on the page.
// To move a paper along, change `status` (and move it to that block, to keep the file tidy).

/** Allowed tags: topics for recent work, fields for older papers. The build fails on any other. */
export const TAGS = [
  'representations',
  'interpretability',
  'scaling',
  'architectures',
  'alignment',
  'reasoning',
  'agents',
  'neuroscience',
  'linguistics',
  'information-theory',
  'cognitive-science',
  'robotics',
  'philosophy',
  'psychology',
] as const;

export type PaperTag = (typeof TAGS)[number];
export type PaperStatus = 'reading' | 'queued' | 'read';
export type PaperKind = 'paper' | 'blog' | 'guide' | 'tutorial';

export interface Paper {
  title: string;
  url: string;
  status: PaperStatus;
  authors?: string;
  year?: number;
  tags?: PaperTag[];
  /** Defaults to 'paper', which gets no label. */
  kind?: PaperKind;
  /** One short line, in your own words. */
  takeaway?: string;
  /** 1-5. Leave out if you haven't formed a view yet. */
  rating?: 1 | 2 | 3 | 4 | 5;
}

export const papers: Paper[] = [
  // ── reading ──────────────────────────────────────────────
  {
    title: 'The Platonic Representation Hypothesis',
    url: 'https://arxiv.org/abs/2405.07987',
    status: 'reading',
    authors: 'Huh et al.',
    year: 2024,
    tags: ['representations', 'philosophy'],
  },
  {
    title: 'Similarity of Neural Network Representations Revisited',
    url: 'https://arxiv.org/abs/1905.00414',
    status: 'reading',
    authors: 'Kornblith et al.',
    year: 2019,
    tags: ['representations'],
  },
  {
    title: 'Prediction and Entropy of Printed English',
    url: 'https://sites.socsci.uci.edu/~rfutrell/teaching/itl-davis/readings/shannon1951prediction.pdf',
    status: 'reading',
    authors: 'Shannon',
    year: 1951,
    tags: ['linguistics', 'information-theory'],
  },

  // ── queued ───────────────────────────────────────────────
  {
    title: 'Harnessing the Universal Geometry of Embeddings',
    url: 'https://arxiv.org/abs/2505.12540',
    status: 'queued',
    authors: 'Jha et al.',
    year: 2025,
    tags: ['representations'],
  },
  {
    title: 'A Tutorial on How to Learn to Transform Noise to Anything',
    url: 'https://love4all.ai/blog/a-tutorial-on-how-to-learn-to-transform-noise-to-anything',
    status: 'queued',
    kind: 'tutorial',
    authors: 'de Freitas',
    year: 2026,
    tags: ['architectures'],
  },
  {
    title: 'Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer',
    url: 'https://arxiv.org/abs/1701.06538',
    status: 'queued',
    authors: 'Shazeer et al.',
    year: 2017,
    tags: ['architectures', 'scaling'],
  },
  {
    title: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding',
    url: 'https://arxiv.org/abs/1810.04805',
    status: 'queued',
    authors: 'Devlin et al.',
    year: 2018,
    tags: ['architectures'],
  },
  {
    title: 'Training Language Models to Follow Instructions with Human Feedback',
    url: 'https://arxiv.org/abs/2203.02155',
    status: 'queued',
    authors: 'Ouyang et al.',
    year: 2022,
    tags: ['alignment'],
  },
  {
    title: "Empirical Evidence of Large Language Model's Influence on Human Spoken Communication",
    url: 'https://arxiv.org/abs/2409.01754',
    status: 'queued',
    authors: 'Yakura et al.',
    year: 2024,
    tags: ['linguistics', 'psychology'],
  },
  {
    title: 'An Energy-Based Perspective on Machine Learning',
    url: 'https://arxiv.org/abs/2611.14383',
    status: 'queued',
    authors: 'Dai & Du',
    year: 2026,
    tags: ['architectures'],
  },
  {
    title: 'Numerosity Is Directly Sensed and Dynamically Transformed in the Human Brain',
    url: 'https://www.nature.com/articles/s41467-026-79330-x',
    status: 'queued',
    authors: 'Karami et al.',
    year: 2026,
    tags: ['neuroscience', 'psychology'],
  },
  {
    title: 'The History of Looping',
    url: 'https://www.alphaxiv.org/guides/history-of-looping',
    status: 'queued',
    kind: 'guide',
    authors: 'alphaXiv',
    year: 2026,
    tags: ['architectures', 'neuroscience'],
  },
  {
    title: 'Sparse Reward Subsystem in Large Language Models',
    url: 'https://arxiv.org/abs/2602.00986',
    status: 'queued',
    authors: 'Xu, Yuksekgonul & Zou',
    year: 2026,
    tags: ['interpretability'],
  },
  {
    title: 'Defeating Nondeterminism in LLM Inference',
    url: 'https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/',
    status: 'queued',
    kind: 'blog',
    authors: 'He (Thinking Machines)',
    year: 2025,
    tags: ['architectures'],
  },
  {
    title: 'Learning Internal Representations by Error Propagation',
    url: 'https://stanford.edu/~jlmcc/papers/PDP/Volume%201/Chap8_PDP86.pdf',
    status: 'queued',
    authors: 'Rumelhart, Hinton & Williams',
    year: 1986,
    tags: ['cognitive-science'],
  },
  {
    title: 'Large-Scale Online Deanonymization with LLMs',
    url: 'https://arxiv.org/abs/2602.16800',
    status: 'queued',
    authors: 'Lermen et al.',
    year: 2026,
    tags: ['agents'],
  },
  {
    title:
      'Distilling Step-by-Step! Outperforming Larger Language Models with Less Training Data and Smaller Model Sizes',
    url: 'https://arxiv.org/abs/2305.02301',
    status: 'queued',
    authors: 'Hsieh et al.',
    year: 2023,
    tags: ['reasoning'],
  },
  {
    title: 'H-JEPA: End-to-End Learning of Hierarchical World Models for Visual Planning',
    url: 'https://arxiv.org/abs/2610.06805',
    status: 'queued',
    authors: 'Zhang et al.',
    year: 2026,
    tags: ['agents', 'representations'],
  },
  {
    title: 'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models',
    url: 'https://arxiv.org/abs/2201.11903',
    status: 'queued',
    authors: 'Wei et al.',
    year: 2022,
    tags: ['reasoning'],
  },
  {
    title: 'Reasoning Models Generate Societies of Thought',
    url: 'https://arxiv.org/abs/2601.10825',
    status: 'queued',
    authors: 'Kim et al.',
    year: 2026,
    tags: ['reasoning'],
  },
  {
    title: 'PenGPT: A Generative Transformer for Handwriting and Sketches',
    url: 'https://arxiv.org/abs/2611.38036',
    status: 'queued',
    authors: 'Greydanus',
    year: 2026,
    tags: ['architectures'],
  },
  {
    title: 'Inside-Out: Hidden Factual Knowledge in LLMs',
    url: 'https://arxiv.org/abs/2503.15299',
    status: 'queued',
    authors: 'Gekhman et al.',
    year: 2025,
    tags: ['interpretability'],
  },
  {
    title: 'Robust Agents Learn Causal World Models',
    url: 'https://arxiv.org/abs/2402.10877',
    status: 'queued',
    authors: 'Richens & Everitt',
    year: 2024,
    tags: ['agents'],
  },

  // ── read ─────────────────────────────────────────────────
  {
    title: 'A Neural Probabilistic Language Model',
    url: 'https://jmlr.org/papers/volume3/tmp/bengio03a.pdf',
    status: 'read',
    authors: 'Bengio et al.',
    year: 2003,
    tags: ['linguistics'],
  },
  {
    title: 'Neural Machine Translation by Jointly Learning to Align and Translate',
    url: 'https://arxiv.org/abs/1409.0473',
    status: 'read',
    authors: 'Bahdanau, Cho & Bengio',
    year: 2014,
    tags: ['architectures'],
  },
  {
    title: 'Sequence to Sequence Learning with Neural Networks',
    url: 'https://arxiv.org/abs/1409.3215',
    status: 'read',
    authors: 'Sutskever, Vinyals & Le',
    year: 2014,
    tags: ['architectures'],
  },
  {
    title: 'Scaling Laws for Neural Language Models',
    url: 'https://arxiv.org/abs/2001.08361',
    status: 'read',
    authors: 'Kaplan et al.',
    year: 2020,
    tags: ['scaling'],
  },
  {
    title: 'Emergent Abilities of Large Language Models',
    url: 'https://arxiv.org/abs/2206.07682',
    status: 'read',
    authors: 'Wei et al.',
    year: 2022,
    tags: ['scaling'],
  },
  {
    title: 'Generating Sequences With Recurrent Neural Networks',
    url: 'https://arxiv.org/abs/1308.0850',
    status: 'read',
    authors: 'Graves',
    year: 2013,
    tags: ['architectures'],
  },
  {
    title: 'Attention Is All You Need',
    url: 'https://arxiv.org/abs/1706.03762',
    status: 'read',
    authors: 'Vaswani et al.',
    year: 2017,
    tags: ['architectures'],
  },
  {
    title: 'Introducing Theta: The First Foundation Model of Neural Networks',
    url: 'https://weightspacelabs.ai/theta/',
    status: 'read',
    kind: 'blog',
    authors: 'Knyazev et al.',
    year: 2026,
    tags: ['representations'],
  },
  {
    title: 'Agentic AI and the Next Intelligence Explosion',
    url: 'https://www.science.org/doi/10.1126/science.aeg1895',
    status: 'read',
    authors: 'Evans, Bratton & Agüera y Arcas',
    year: 2026,
    tags: ['agents', 'philosophy'],
  },
  {
    title: 'Corrective Retrieval Augmented Generation',
    url: 'https://arxiv.org/abs/2401.15884',
    status: 'read',
    authors: 'Yan et al.',
    year: 2024,
    tags: ['architectures'],
  },
];

// Build-time checks: the page imports this module, so a bad entry fails `npm run build`.
const seen = new Set<string>();
for (const p of papers) {
  for (const t of p.tags ?? []) {
    if (!(TAGS as readonly string[]).includes(t)) {
      throw new Error(`papers.ts: unknown tag "${t}" on "${p.title}". Allowed: ${TAGS.join(', ')}`);
    }
  }
  if (seen.has(p.url)) throw new Error(`papers.ts: duplicate url ${p.url}`);
  seen.add(p.url);
  if (p.rating !== undefined && ![1, 2, 3, 4, 5].includes(p.rating)) {
    throw new Error(`papers.ts: rating must be 1-5 on "${p.title}"`);
  }
}
