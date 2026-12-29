export const base = process.env.NEXT_PUBLIC_BASE_PATH || "",
  site =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://tharu1010.github.io/My-Portfolio/",
  github = "https://github.com/tharu1010",
  linkedin = "https://linkedin.com/in/mihiri-tharushika-8b266a322",
  mail = "mihiritharushika030@gmail.com",
  cv = base + "/Mihiri-Tharushika-CV.pdf";
export const skills = [
  ["Programming", "Java, JavaScript, C, C++, PHP"],
  ["Frontend", "React, HTML, CSS, Tailwind CSS"],
  ["Backend", "Node.js, Express, Spring Boot, REST APIs"],
  ["Databases", "MongoDB, MySQL"],
  ["AI & ML", "Bi-LSTM, attention, Isolation Forest"],
  ["NLP", "Aspect-based sentiment analysis, review credibility"],
  ["Mobile", "React Native, Expo, Android"],
  [
    "Developer tools",
    "Git, Figma, IntelliJ IDEA, Android Studio, Eclipse, Visual Studio, Draw.io",
  ],
];
export const exploring = [
  "Linux",
  "Docker",
  "CI/CD",
  "Kubernetes",
  "Cloud engineering",
];
export const education = [
  [
    "Feb 2023 – Present",
    "BSc (Hons) in Information Technology",
    "Sri Lanka Institute of Information Technology (SLIIT) · Specializing in Information Technology",
  ],
  [
    "Commerce stream",
    "G.C.E. Advanced Level",
    "Godapitiya National School, Matara, Sri Lanka",
  ],
];
export const experience = [
  [
    "UniHub.lk · November 2026 – Present",
    "Social Media Handler",
    "I manage UniHub.lk’s social media and create posts about study resources, tutoring and student accommodation.",
  ],
  [
    "2026 · Weda.lk",
    "Undergraduate Researcher",
    "I built the review intelligence component for a team project matching Sri Lankan households with maintenance providers.",
  ],
  [
    "VIHI IT Solutions · Dec 2025 – June 2026",
    "Intern Software Engineer",
    "I worked on a restaurant point-of-sale (POS) system and designed a customizable portfolio that people can adapt to showcase their own work.",
  ],
  [
    "From 2023 · Freelance",
    "Social Media Handler",
    "I created content and tracked audience engagement on Instagram, LinkedIn and Facebook.",
  ],
];
export const certificates = [
  ["Prompt Engineer", "DataCamp", "Prompt engineering course"],
  ["React for Beginners", "Frontend development", "Introductory React course"],
  [
    "Trust-Aware Review Intelligence for Reliable Service Provider Ranking Using Multi-Task Aspect-Based Sentiment Analysis",
    "IEEE ICAC 2026 · Accepted paper",
    "Author · Accepted at the IEEE International Conference on Advancements in Computing. Unpublished.",
  ],
  [
    "Hybrid Recommendation Framework for Intelligent Service Provider Matching",
    "IEEE ICAC 2026 · Full paper",
    "Co-author · Presented for publication at the IEEE International Conference on Advancements in Computing.",
  ],
] as const;
