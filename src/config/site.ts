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
  status: "Open" | "Merged";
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
    {
      title: "Preserve nested assets in pluginctl packages",
      repo: "kubernetes-sigs/headlamp",
      prNumber: 9549,
      url: "https://github.com/kubernetes-sigs/headlamp/pull/9549",
      status: "Open",
      description: "Preserves nested build assets during plugin extraction and packaging, and removes temporary files when packaging fails.",
      technologies: ["TypeScript", "Node.js", "Kubernetes"],
    },
    { title: "Add metrics support to Google Cloud Storage exporter", repo: "open-telemetry/opentelemetry-collector-contrib", prNumber: 54248, url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/54248", status: "Merged", description: "OpenTelemetry Collector contribution.", technologies: ["Go", "OpenTelemetry"] },
    { title: "Add metrics support to Google Cloud Storage exporter", repo: "open-telemetry/opentelemetry-collector-contrib", prNumber: 53132, url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/53132", status: "Merged", description: "Added metrics export with JSON and Protobuf serialization, configurable encodings, gzip/zstd compression, and integration tests.", technologies: ["Go", "OpenTelemetry", "Google Cloud Storage"] },
    { title: "OpenTelemetry Collector contribution", repo: "open-telemetry/opentelemetry-collector-contrib", prNumber: 52861, url: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/52861", status: "Merged", description: "OpenTelemetry Collector contribution.", technologies: ["Go", "OpenTelemetry"] },
    { title: "Fail K8S_PRIMARY_ROLLOUT when Istio VirtualService is missing", repo: "pipe-cd/pipecd", prNumber: 7758, url: "https://github.com/pipe-cd/pipecd/pull/7758", status: "Merged", description: "**What this PR does**: Fail `K8S_PRIMARY_ROLLOUT` before generating, applying, or pruning manifests when Istio traffic routing is configured and no matching `VirtualService` manifest is found, in both `pipedv1` and legacy `piped`. Adds regression tests with `p", technologies: ["Open Source"] },
    { title: "Create vaishnav.md", repo: "kubernetes-sigs/contributor-playground", prNumber: 1823, url: "https://github.com/kubernetes-sigs/contributor-playground/pull/1823", status: "Merged", description: "Open source contribution.", technologies: ["Open Source"] },
    { title: "fix: Ensure frontend dependencies are installed before starting dev server in start-dev.sh", repo: "kubestellar/console", prNumber: 7939, url: "https://github.com/kubestellar/console/pull/7939", status: "Merged", description: "Problem Running ./start-dev.sh from a fresh git clone fails with vite: command not found because npm install is never executed. The bootstrap block (lines 78-79) runs npm install only when cloning via curl \u2014 but when running ./start-dev.sh from an existing clo", technologies: ["Open Source"] },
    { title: "Fix shell interpolation injection vulnerabilities", repo: "hivecommons/hive", prNumber: 436, url: "https://github.com/hivecommons/hive/pull/436", status: "Merged", description: "Here's the complete PR body, ready to paste: --- ### Description Fixes a P0 security vulnerability where nine `python3 -c` invocations in `dashboard/health-check.sh` and `dashboard/api-collector.sh` interpolated shell environment variables directly into Python", technologies: ["Open Source"] },
    { title: "fix(provider): force HTTP/1.1 for DockerModel image generation (#390)", repo: "kestra-io/plugin-ai", prNumber: 459, url: "https://github.com/kestra-io/plugin-ai/pull/459", status: "Merged", description: "### What changes are being made and why? Closes #390. The `DockerModel` provider's image generation previously failed against Docker Model Runner with a field required error: ```json {\"detail\":[{\"type\":\"missing\",\"loc\":[\"body\"],\"msg\":\"Field required\",\"input\":nu", technologies: ["Open Source"] },
    { title: "fix(ui): display provider and model for RAG ingestion tasks in topology view", repo: "kestra-io/plugin-ai", prNumber: 456, url: "https://github.com/kestra-io/plugin-ai/pull/456", status: "Merged", description: "### What changes are being made and why? Closes #424 When viewing a flow containing an `io.kestra.plugin.ai.rag.IngestDocument` (or `Search`) task in the topology view, the Provider and Model were displayed as blank (`\u2014`). **Root Cause:** In `AITopologyDetails", technologies: ["Open Source"] },
    { title: "docs: fix OTEL_EXPORTER_OTLP_PROTOCOL default and document missing runtime env vars", repo: "open-telemetry/opentelemetry-go-compile-instrumentation", prNumber: 914, url: "https://github.com/open-telemetry/opentelemetry-go-compile-instrumentation/pull/914", status: "Merged", description: "## Description docs/troubleshooting.md incorrectly documents the default value of OTEL_EXPORTER_OTLP_PROTOCOL as grpc. The actual default is http/protobuf, per the project's own code (pkg/runtime/otel_setup.go:32-44, pkg/runtime/setup.go:151-159), which docume", technologies: ["Open Source"] },
    { title: "fix: correct typo in troubleshooting README title", repo: "kubestellar/console-kb", prNumber: 2025, url: "https://github.com/kubestellar/console-kb/pull/2025", status: "Merged", description: "## Description Fixes a typo in the troubleshooting README title in `fixes/troubleshooting/README.md`. This is a documentation-only change and does not affect code or behavior. ## Related Issue Fixes #<issue-number> ## Type of Change - [ ] Bug fix (non-breaking", technologies: ["Open Source"] },
    { title: "\ud83d\udcd6 fix: correct typo in observability README title", repo: "kubestellar/console-kb", prNumber: 2021, url: "https://github.com/kubestellar/console-kb/pull/2021", status: "Merged", description: "## Description Fixes a typo in the title of fixes/observability/README.md \"ouservauility\" was corrected to \"observability\" ## Related Issue N/A \u2014 standalone typo fix ## Type of Change <!-- Mark the relevant option with an \"x\" --> - [ ] Bug fix - [ ] New featur", technologies: ["Open Source"] },
    { title: "feat(blueprint): GitLab environment deployment failure and rollout health sentinel", repo: "kestra-io/blueprints", prNumber: 3377, url: "https://github.com/kestra-io/blueprints/pull/3377", status: "Merged", description: "## Description Adds a new production-ready blueprint: `gitlab-environment-deployment-failure-sentinel`. This blueprint audits environment rollout statuses across target GitLab environments (e.g. production, staging, uat) using the GitLab GraphQL API, detects f", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprint): GraphQL multi-environment schema parity and drift sentinel", repo: "kestra-io/blueprints", prNumber: 3376, url: "https://github.com/kestra-io/blueprints/pull/3376", status: "Merged", description: "## Description Adds a new production-ready blueprint: `graphql-multi-environment-schema-parity-sentinel`. This blueprint audits schema parity across multiple environments (e.g. Staging vs Production) using native GraphQL introspection queries, computes structu", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprint): Shopify unfulfilled paid order SLA aging sentinel", repo: "kestra-io/blueprints", prNumber: 3375, url: "https://github.com/kestra-io/blueprints/pull/3375", status: "Merged", description: "## Description Adds a new production-ready blueprint: `shopify-stale-unfulfilled-paid-order-sentinel`. This blueprint queries the Shopify Admin GraphQL API for paid customer orders awaiting shipping fulfillment, evaluates order aging in hours relative to purch", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprint): Linear stalled customer support escalation sync sentinel", repo: "kestra-io/blueprints", prNumber: 3374, url: "https://github.com/kestra-io/blueprints/pull/3374", status: "Merged", description: "## Description Adds a new production-ready blueprint: `linear-customer-support-escalation-sentinel`. This blueprint audits active customer escalation issues in Linear via the Linear GraphQL API, computes ticket inactivity aging in Python, detects SLA breaches,", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprint): GitLab merge request missing approval and reviewer sentinel", repo: "kestra-io/blueprints", prNumber: 3373, url: "https://github.com/kestra-io/blueprints/pull/3373", status: "Merged", description: "## Description Adds a new production-ready blueprint: `gitlab-merge-request-approval-gate`. This blueprint audits active GitLab merge requests targeting sensitive branches (e.g. `main` or `release`) via the GitLab GraphQL API, detects merge requests lacking as", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprint): GraphQL mutation error rate and partial failure sentinel", repo: "kestra-io/blueprints", prNumber: 3372, url: "https://github.com/kestra-io/blueprints/pull/3372", status: "Merged", description: "## Description Adds a new production-ready blueprint: `graphql-mutation-error-rate-sentinel`. This blueprint probes GraphQL API mutation endpoints to detect partial execution errors (where HTTP status is 200 OK but the payload contains an `errors` array). It e", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprint): GitHub release binary download milestone and adoption digest", repo: "kestra-io/blueprints", prNumber: 3371, url: "https://github.com/kestra-io/blueprints/pull/3371", status: "Merged", description: "## Description Adds a new production-ready blueprint: `github-release-download-milestone-digest`. This blueprint aggregates binary asset download metrics across published GitHub releases using GitHub GraphQL API, processes counters in a sandboxed Python task, ", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprints): add gitlab ci pipeline duration regression watchdog", repo: "kestra-io/blueprints", prNumber: 3365, url: "https://github.com/kestra-io/blueprints/pull/3365", status: "Merged", description: "## Blueprint Audit GitLab CI pipelines via GraphQL API for execution duration regressions and alert DevOps teams in Slack to prevent slow builds and runner cost spikes. ## Checklist - [x] I ran this flow on Kestra 2.0 and it calls the real system named in the ", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprints): add graphql federated subgraph health and sdl schema sentinel", repo: "kestra-io/blueprints", prNumber: 3364, url: "https://github.com/kestra-io/blueprints/pull/3364", status: "Merged", description: "## Blueprint Probe GraphQL federated subgraphs for _service SDL schema availability every 5 minutes and alert SRE teams in Slack to prevent supergraph composition outages. ## Checklist - [x] I ran this flow on Kestra 2.0 and it calls the real system named in t", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprints): add linear urgent unassigned issue triage sentinel", repo: "kestra-io/blueprints", prNumber: 3353, url: "https://github.com/kestra-io/blueprints/pull/3353", status: "Merged", description: "## Blueprint Audit Linear issues via GraphQL API for urgent unassigned bugs and dispatch high-priority Slack alerts to on-call engineers to meet customer response SLAs. ## Checklist - [x] I ran this flow on Kestra 2.0 and it calls the real system named in the ", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprints): add graphql schema breaking change preflight gate", repo: "kestra-io/blueprints", prNumber: 3351, url: "https://github.com/kestra-io/blueprints/pull/3351", status: "Merged", description: "## Blueprint Audit GraphQL schema changes between staging and production via introspection, detect breaking field deletions, and alert teams to prevent API client failures. ## Checklist - [x] I ran this flow on Kestra 2.0 and it calls the real system named in ", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprints): add graphql synthetic health and resolver canary probe", repo: "kestra-io/blueprints", prNumber: 3350, url: "https://github.com/kestra-io/blueprints/pull/3350", status: "Merged", description: "## Blueprint Run synthetic GraphQL health canary probes every 5 minutes, validate root typename responses, and dispatch urgent Slack alerts on silent resolver errors. ## Checklist - [x] I ran this flow on Kestra 2.0 and it calls the real system named in the ti", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprints): add shopify unfulfilled high-risk order fraud review gate", repo: "kestra-io/blueprints", prNumber: 3346, url: "https://github.com/kestra-io/blueprints/pull/3346", status: "Merged", description: "## Blueprint Audit Shopify unfulfilled orders for high fraud risk via GraphQL Admin API, trigger urgent Slack alerts, and pause automated fulfillment to prevent chargebacks. ## Checklist - [x] I ran this flow on Kestra 2.0 and it calls the real system named in", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprints): add graphql query depth and complexity limit enforcement gate", repo: "kestra-io/blueprints", prNumber: 3342, url: "https://github.com/kestra-io/blueprints/pull/3342", status: "Merged", description: "## Blueprint Assert that GraphQL APIs enforce query depth and complexity limits before deployment, blocking recursive query denial-of-service (DoS) vulnerabilities. ## Checklist - [x] I ran this flow on Kestra 2.0 and it calls the real system named in the titl", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprints): add graphql deprecated field and schema evolution audit sentinel", repo: "kestra-io/blueprints", prNumber: 3341, url: "https://github.com/kestra-io/blueprints/pull/3341", status: "Merged", description: "## Blueprint Audit GraphQL schemas for deprecated fields, arguments, and enum values using introspection, tracking sunsetting timelines with Slack digests and deployment thresholds. ## Checklist - [x] I ran this flow on Kestra 2.0 and it calls the real system ", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprints): add graphql production introspection exposure sentinel", repo: "kestra-io/blueprints", prNumber: 3339, url: "https://github.com/kestra-io/blueprints/pull/3339", status: "Merged", description: "## Blueprint Audit production GraphQL endpoints for unauthorized schema introspection, detect type exposure, and alert security teams on schema leakage. ## Checklist - [x] I ran this flow on Kestra 2.0 and it calls the real system named in the title (no hard-c", technologies: ["Kestra", "YAML"] },
    { title: "feat(blueprints): add sqlite foreign key referential integrity sentinel", repo: "kestra-io/blueprints", prNumber: 3336, url: "https://github.com/kestra-io/blueprints/pull/3336", status: "Merged", description: "## Blueprint Automate referential integrity auditing for SQLite databases using native `PRAGMA foreign_key_check;`, detecting broken relational constraints and orphaned records with Slack alerts and failure gates. ## Checklist - [x] I ran this flow on Kestra 2", technologies: ["Kestra", "YAML"] },
  ] as OpenSourceContribution[],  github: { username: "thisisvaishnav", contributionsLastYear: "" },
  footerNote: "Built by Vaishnav Verma",
} as const;

export type Site = typeof site;
