const trust =
    "Trust-Aware Review Intelligence for Reliable Service Provider Ranking Using Multi-Task Aspect-Based Sentiment Analysis",
  hybrid =
    "Hybrid Recommendation Framework for Intelligent Service Provider Matching";
export const publications = [
  [
    "Research Square",
    "Co-author · Preprint",
    "An Integrated Hybrid Recommendation and Trust-Aware Review Intelligence Framework for Reliable Service Provider Matching",
    "https://doi.org/10.21203/rs.3.rs-10764887/v1",
    "Read preprint",
  ],
  ["IEEE ICAC 2026", "Author · Accepted full paper · Unpublished", trust],
  [
    "IEEE ICAC 2026",
    "Co-author · Full paper presented for publication",
    hybrid,
    "https://icac.lk/day1/",
    "View program",
  ],
  ["ICCMM 2026", "Author · Published abstract", trust],
  ["ICCMM 2026", "Co-author · Published abstract", hybrid],
];
export const pipeline = [
  [
    "Hybrid recommendation",
    "Combines recommendation algorithms to select a target pool of 20 providers.",
  ],
  [
    "Context & timing",
    "Refines the pool to 10 providers using time and context.",
  ],
  [
    "Skill verification",
    "Independently assesses provider skills and credibility.",
  ],
  [
    "Review intelligence",
    "My component uses a multi-task Bi-LSTM with attention to read sentiment and an Isolation Forest to flag unusual reviews. These signals inform the final five recommendations.",
  ],
];
export const metrics = [
  [25000, "Customer reviews"],
  [14, "Service categories"],
  [88.6, "Mean sentiment accuracy"],
  [96, "Credibility accuracy"],
] as const;
