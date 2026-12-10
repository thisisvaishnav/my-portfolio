export type Project = {
  title: string;
  blurb: string;
  story?: string;
  stack: string[];
  year: string;
  links: { live?: string; source?: string };
  featured?: boolean;
  status?: string;
  image?: string;
  categories?: ("Frontend" | "Backend" | "Fullstack")[];
};

export type Job = {
  company: string;
  role: string;
  period: string;
  blurb: string;
  url?: string;
};

export type FreelanceProject = {
  title: string;
  category: string;
  description: string;
  overview: string;
  responsibilities: string[];
  technologies: string[];
  fullStack: string[];
};

export type Post = {
  title: string;
  summary: string;
  date: string;
  url: string;
  readingTime?: string;
};

export type OpenSourceContribution = {
  title: string;
  repo: string;
  prNumber: number;
  url: string;
  status: "Merged";
  description: string;
  technologies: string[];
};

export const site = {
  name: "Vaishnav Verma",
  firstName: "Vaishnav",
  url: "https://vaishnav.email",
  quote: { text: "Simplicity is prerequisite for reliability.", author: "Edsger W. Dijkstra" },
  profileImages: ["/vaishnav-avatar.png"],
  bannerImage: "/vaishnav-banner.svg",
  socialBannerImage: "/vaishnav-banner.svg",
  initials: "VV",
  role: "Software Engineering Student & Open Source Contributor",
  location: "Greater Noida, India",
  timezone: "Asia/Kolkata",
  email: "vaishnavxwork@gmail.com",
  greeting: "Hey, I'm Vaishnav",
  tagline: "I build reliable developer tools and infrastructure, and contribute to open source projects across telemetry, workflows, and automation.",
  about: [
    "I'm a software engineering student and open source contributor to OpenTelemetry, Kestra, and n8n.",
    "I work with Go, TypeScript, and Python across distributed systems, developer tooling, and automated testing.",
    "I'm especially interested in software supply chain security, developer experience, and reliable infrastructure. I study Computer Science and Data Science at IILM University in Greater Noida (2024–2028)."
  ],
  tldr: ["Open source contributor.", "Building developer tools.", "Interested in reliable infrastructure.", "B.Tech student, 2024–2028."],
  status: {
    available: true,
    availableText: "open to opportunities",
    nowLearning: "Distributed systems • Infrastructure • Security",
    nowBuilding: "Guard and Supercoin",
    nowListening: "",
  },
  socials: {
    github: "https://github.com/thisisvaishnav",
    twitter: "",
    linkedin: "https://www.linkedin.com/in/vaishnav-verma-2055b831b/",
    email: "mailto:vaishnavxwork@gmail.com",
    resume: "/vaishnav-verma-resume.pdf",
    discord: "",
    medium: "",
  },
  experience: [
    { company: "OpenTelemetry (CNCF)", role: "Open Source Contributor", period: "2026", blurb: "Added metrics export support to the Google Cloud Storage exporter, including serialization, compression, resource partitioning, and integration tests.", url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/53132" },
    { company: "Kestra", role: "Open Source Contributor", period: "2026", blurb: "Authored 17 merged workflow blueprints and fixed AI plugin issues involving image generation and RAG provider display.", url: "https://github.com/kestra-io" },
    { company: "n8n", role: "Open Source Contributor", period: "2026", blurb: "Fixed undefined configuration defaults in the Weaviate Vector Store node.", url: "https://github.com/n8n-io/n8n" },
    { company: "Hive", role: "Open Source Contributor", period: "2026", blurb: "Patched a shell interpolation injection vulnerability in development tooling.", url: "https://github.com/hivecommons/hive" },
  ] as Job[],
  freelanceProjects: [] as FreelanceProject[],
  projects: [
    { title: "Guard", blurb: "A graph powered test selection engine that reduced runtime by 67.3% with zero missed failures in a 494-test Flask benchmark.", story: "Uses FalkorDB and Cypher to select tests. A three-tier risk policy triggers full-suite execution for high-risk changes, with automated feedback for unsafe changes.", stack: ["Python", "FalkorDB", "Cypher", "pytest", "CLI"], year: "2026", links: { live: "https://guard-beige.vercel.app/", source: "https://github.com/thisisvaishnav/guard" }, featured: true, image: "/project-images/guard.png", categories: ["Backend"] },
    { title: "Supercoin", blurb: "A real-time paper trading exchange with market and limit orders, partial fills, and live profit and loss.", story: "Three services coordinate an in-memory matching engine, Redis FIFO queues, PostgreSQL, and JWT-authenticated WebSocket streaming. Market data updates every 100ms.", stack: ["TypeScript", "Bun", "Redis", "PostgreSQL", "React", "Docker"], year: "2026", links: { live: "https://supercoin-cyt3.vercel.app/", source: "https://github.com/thisisvaishnav/supercoin" }, featured: true, image: "/project-images/supercoin.png", categories: ["Fullstack", "Backend"] },
  ] as Project[],
  skills: ["Go", "TypeScript", "JavaScript", "Python", "SQL", "React", "Next.js", "Tailwind CSS", "Gin", "FastAPI", "Bun", "REST APIs", "WebSockets", "Docker", "Kubernetes", "Linux", "Git", "GitHub Actions", "pytest", "PostgreSQL", "Redis", "FalkorDB"],
  writing: [] as Post[],
  openSourceContributions: [
    { title: "Add metrics support to Google Cloud Storage exporter", repo: "open-telemetry/opentelemetry-collector-contrib", prNumber: 53132, url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/53132", status: "Merged", description: "Added metrics export with JSON and Protobuf serialization, configurable encodings, gzip/zstd compression, and integration tests.", technologies: ["Go", "OpenTelemetry", "Google Cloud Storage"] },
  ] as OpenSourceContribution[],
  github: { username: "thisisvaishnav", contributionsLastYear: "" },
  footerNote: "Built by Vaishnav Verma",
} as const;

export type Site = typeof site;
