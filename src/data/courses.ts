import { Course, QAQuestion } from '../types/learning';

export const COURSES: Course[] = [
  {
    id: 'fullstack-typescript-systems',
    slug: 'fullstack-typescript-systems',
    title: 'Full-Stack TypeScript & Distributed Systems',
    subtitle:
      'Architect resilient APIs, end-to-end type-safe clients, event-driven queues, and zero-downtime Postgres migrations.',
    category: 'Development',
    level: 'Intermediate',
    classType: 'Self-Paced Video',
    price: 89,
    originalPrice: 129,
    includedInPro: true,
    isBestClass: true,
    badgeLabel: 'Best Class',
    rating: 4.9,
    reviewCount: 1420,
    studentsCount: 14280,
    durationHours: 18.5,
    durationLabel: '18h 30m',
    lastUpdated: 'November 2026',
    isFeatured: true,
    thumbnailUrl: '/src/assets/images/course_fullstack_systems_1796569152530.jpg',
    instructor: {
      name: 'Elena Rostova',
      title: 'Principal Systems Architect',
      company: 'Lattice Cloud',
      bio: 'Elena has spent 12 years building low-latency financial ledgers and developer infrastructure at scale. She previously led core platform engineering for multi-region TypeScript services handling 40k+ requests per second.',
      initials: 'ER',
      totalStudents: 41200,
      coursesCount: 4,
      rating: 4.9,
    },
    learningOutcomes: [
      'Design strict end-to-end TypeScript schemas shared across client, API, and database layers',
      'Implement idempotent webhooks, transactional outbox patterns, and distributed rate limiters',
      'Profile PostgreSQL query plans, eliminate N+1 bottlenecks, and ship zero-downtime migrations',
      'Build resilient observability with structured logging, OpenTelemetry spans, and circuit breakers',
    ],
    modules: [
      {
        id: 'mod-fs-1',
        title: '01. End-to-End Type Contracts & Domain Modeling',
        description: 'Establish shared validation boundaries and algebraic error types across your stack.',
        lessons: [
          {
            id: 'fs-1-1',
            title: 'Boundary Validation vs Internal Domain Types',
            duration: '14:20',
            durationMinutes: 14,
            isFreePreview: true,
            summary:
              'Learn why runtime schema parsing at the network edge eliminates entire classes of defensive null checks inside business logic.',
            keyTakeaways: [
              'Separate transport DTOs from validated domain entities',
              'Use discriminated unions to model explicit failure states instead of throwing untyped errors',
              'Enforce compile-time exhaustiveness checks with never assertions',
            ],
            codeSnippet: {
              language: 'typescript',
              filename: 'src/domain/result.ts',
              code: `export type Result<T, E extends { code: string }> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export function matchResult<T, E extends { code: string }, R>(
  res: Result<T, E>,
  handlers: { ok: (val: T) => R; err: (e: E) => R }
): R {
  return res.ok ? handlers.ok(res.value) : handlers.err(res.error);
}`,
            },
            resources: [
              { id: 'res-fs-1', title: 'Domain Modeling Starter Repo', fileType: 'ZIP', size: '2.4 MB' },
              { id: 'res-fs-2', title: 'Result Pattern Cheat Sheet', fileType: 'PDF', size: '480 KB' },
            ],
          },
          {
            id: 'fs-1-2',
            title: 'Zero-Overhead Schema Serialization',
            duration: '18:45',
            durationMinutes: 19,
            summary:
              'Benchmark JSON parsing bottlenecks and build streaming validation pipelines for high-throughput endpoints.',
            keyTakeaways: [
              'Avoid redundant deep-cloning during request middleware execution',
              'Streamline payload validation for nested arrays and pagination cursors',
            ],
            resources: [
              { id: 'res-fs-3', title: 'Serialization Benchmark Suite', fileType: 'TS', size: '18 KB' },
            ],
          },
          {
            id: 'fs-1-3',
            title: 'Workshop: Typed RPC Router from Scratch',
            duration: '24:10',
            durationMinutes: 24,
            summary:
              'Build a minimal, zero-dependency typed RPC client and server bridge with inferred input and output types.',
            keyTakeaways: [
              'Infer route parameters and response payloads with TypeScript conditional types',
              'Implement deterministic error serialization across HTTP status codes',
            ],
            resources: [
              { id: 'res-fs-4', title: 'Typed RPC Lab Solution', fileType: 'ZIP', size: '1.1 MB' },
            ],
          },
        ],
      },
      {
        id: 'mod-fs-2',
        title: '02. Postgres Internals & Transactional Integrity',
        description: 'Master locking, indexing strategies, and reliable multi-step mutations.',
        lessons: [
          {
            id: 'fs-2-1',
            title: 'MVCC, Isolation Levels & Optimistic Locking',
            duration: '21:15',
            durationMinutes: 21,
            summary:
              'Understand how PostgreSQL handles concurrent writes without blocking readers and when to apply serializable transactions.',
            keyTakeaways: [
              'Detect lost updates using version columns and compare-and-swap queries',
              'Choose between Read Committed and Repeatable Read for financial mutations',
            ],
            resources: [
              { id: 'res-fs-5', title: 'Postgres Concurrency Lab SQL', fileType: 'SQL', size: '42 KB' },
            ],
          },
          {
            id: 'fs-2-2',
            title: 'The Transactional Outbox Pattern',
            duration: '19:50',
            durationMinutes: 20,
            summary:
              'Guarantee reliable event delivery to downstream queues without dual-write race conditions.',
            keyTakeaways: [
              'Persist domain state and outbox events inside one atomic database transaction',
              'Design idempotent consumers using deduplication keys',
            ],
            resources: [
              { id: 'res-fs-6', title: 'Outbox Worker Architecture Diagram', fileType: 'PDF', size: '1.2 MB' },
            ],
          },
        ],
      },
      {
        id: 'mod-fs-3',
        title: '03. Production Resilience & Observability',
        description: 'Ship systems that degrade gracefully under traffic spikes and partial outages.',
        lessons: [
          {
            id: 'fs-3-1',
            title: 'Sliding Window Rate Limiters in Redis',
            duration: '16:40',
            durationMinutes: 17,
            summary:
              'Implement atomic Lua-backed rate limiting with token buckets and clear retry-after headers.',
            keyTakeaways: [
              'Eliminate boundary bursts with sliding log and token bucket algorithms',
              'Propagate standardized RateLimit headers to client SDKs',
            ],
            resources: [
              { id: 'res-fs-7', title: 'Redis Lua Rate Limiter Script', fileType: 'LUA', size: '6 KB' },
            ],
          },
          {
            id: 'fs-3-2',
            title: 'Graceful Shutdown & Zero-Downtime Deploys',
            duration: '15:30',
            durationMinutes: 16,
            summary:
              'Drain in-flight HTTP connections, close database pools cleanly, and survive container restarts.',
            keyTakeaways: [
              'Handle SIGTERM signals with bounded drain timeouts',
              'Separate liveness and readiness health probes',
            ],
            resources: [
              { id: 'res-fs-8', title: 'Production Shutdown Checklist', fileType: 'PDF', size: '310 KB' },
            ],
          },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Marcus Vance',
        role: 'Senior Backend Engineer at Northstar Pay',
        rating: 5,
        date: '2 weeks ago',
        comment:
          'The transactional outbox and Postgres isolation modules alone saved our team weeks of debugging duplicate webhook deliveries.',
      },
      {
        id: 'rev-2',
        author: 'Priya Nair',
        role: 'Staff Engineer at Verve Health',
        rating: 5,
        date: '1 month ago',
        comment:
          'Every lesson skips fluff and goes straight into production trade-offs. Easily the sharpest TypeScript architecture course available.',
      },
    ],
  },
  {
    id: 'design-systems-figma-craft',
    slug: 'design-systems-figma-craft',
    title: 'Design Systems & Interface Craft in Figma',
    subtitle:
      'Build scalable multi-brand token architectures, accessible component APIs, and responsive Auto Layout primitives.',
    category: 'Design',
    level: 'All Levels',
    classType: 'Live Interactive Class',
    liveSchedule: 'Tuesdays & Thursdays · 6:00 PM UTC',
    price: 69,
    originalPrice: 99,
    includedInPro: true,
    isBestClass: true,
    badgeLabel: 'Bestseller',
    rating: 4.9,
    reviewCount: 980,
    studentsCount: 11450,
    durationHours: 12.25,
    durationLabel: '12h 15m',
    lastUpdated: 'October 2026',
    isFeatured: true,
    thumbnailUrl: '/src/assets/images/course_design_systems_1796569152595.jpg',
    instructor: {
      name: 'Soren Lindqvist',
      title: 'Staff Design Technologist',
      company: 'Kinetix Studio',
      bio: 'Soren bridges product design and frontend engineering. He has authored design token pipelines and component libraries used by over 200 engineers across fintech and creative software.',
      initials: 'SL',
      totalStudents: 28900,
      coursesCount: 3,
      rating: 4.9,
    },
    learningOutcomes: [
      'Structure semantic design tokens in Figma Variables for light, dark, and high-contrast themes',
      'Engineer strict component APIs with slot composition and zero visual drift',
      'Establish typographic scales, optical spacing math, and WCAG AA contrast guardrails',
      'Automate token synchronization from Figma directly into Tailwind CSS and React',
    ],
    modules: [
      {
        id: 'mod-ds-1',
        title: '01. Semantic Token Foundations & Color Science',
        description: 'Move beyond raw hex palettes to durable three-tier token systems.',
        lessons: [
          {
            id: 'ds-1-1',
            title: 'Primitive, Semantic & Component Token Tiers',
            duration: '15:40',
            durationMinutes: 16,
            isFreePreview: true,
            summary:
              'Design a predictable naming taxonomy that scales across products without breaking dark mode parity.',
            keyTakeaways: [
              'Separate surface, border, and ink roles from brand hues',
              'Build contrast-verified color ramps using perceptual lightness curves',
            ],
            codeSnippet: {
              language: 'css',
              filename: 'tokens/semantic.css',
              code: `:root {
  --surface-canvas: #f8fafc;
  --surface-card: #ffffff;
  --ink-primary: #0f172a;
  --accent-primary: #4f46e5;
  --border-subtle: rgba(15, 23, 42, 0.08);
}`,
            },
            resources: [
              { id: 'res-ds-1', title: 'Figma Token Taxonomy Kit', fileType: 'FIG', size: '8.2 MB' },
              { id: 'res-ds-2', title: 'Contrast Verification Matrix', fileType: 'CSV', size: '24 KB' },
            ],
          },
          {
            id: 'ds-1-2',
            title: 'Optical Typography & Vertical Rhythm',
            duration: '17:15',
            durationMinutes: 17,
            summary:
              'Calculate line heights, modular type scales, and baseline alignments for dense UI tables and editorial layouts.',
            keyTakeaways: [
              'Apply tabular numerals across dashboards and pricing grids',
              'Balance optical weight compensation on dark surfaces',
            ],
            resources: [
              { id: 'res-ds-3', title: 'Modular Type Scale Calculator', fileType: 'PDF', size: '620 KB' },
            ],
          },
        ],
      },
      {
        id: 'mod-ds-2',
        title: '02. Composable Component Architecture',
        description: 'Eliminate bloated variant explosions with clean sub-component patterns.',
        lessons: [
          {
            id: 'ds-2-1',
            title: 'Auto Layout Constraints & Nested Radius Math',
            duration: '20:10',
            durationMinutes: 20,
            summary:
              'Master inner-to-outer corner radius formulas and responsive container behavior across desktop and mobile.',
            keyTakeaways: [
              'Calculate r_inner = r_outer - padding consistently across cards and modals',
              'Use min/max width bounds so controls never wrap unpredictably',
            ],
            resources: [
              { id: 'res-ds-4', title: 'Component Primitives Workbook', fileType: 'FIG', size: '11.4 MB' },
            ],
          },
          {
            id: 'ds-2-2',
            title: 'Handing Off Tokens to React & Tailwind CSS',
            duration: '22:30',
            durationMinutes: 23,
            summary:
              'Export Figma variables to CSS custom properties and verify visual parity with automated snapshot checks.',
            keyTakeaways: [
              'Transform JSON token definitions into Tailwind v4 @theme blocks',
              'Document interactive focus-visible and disabled states for engineers',
            ],
            resources: [
              { id: 'res-ds-5', title: 'Token Sync CLI Template', fileType: 'ZIP', size: '940 KB' },
            ],
          },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-ds-1',
        author: 'Hannah Kim',
        role: 'Lead Product Designer at ClearDesk',
        rating: 5,
        date: '1 week ago',
        comment:
          'Cleared up every confusion we had about semantic tokens vs component tokens. Our engineering handoff time dropped by half.',
      },
    ],
  },
  {
    id: 'applied-llm-engineering',
    slug: 'applied-llm-engineering',
    title: 'Applied LLM Engineering & Production Agents',
    subtitle:
      'Build reliable retrieval pipelines, deterministic structured outputs, eval harnesses, and tool-using AI agents.',
    category: 'AI',
    level: 'Advanced',
    classType: 'Live Interactive Class',
    liveSchedule: 'Saturdays · 3:00 PM UTC',
    price: 119,
    originalPrice: 169,
    includedInPro: true,
    isBestClass: true,
    badgeLabel: 'Best Class',
    rating: 4.9,
    reviewCount: 1850,
    studentsCount: 19620,
    durationHours: 22.0,
    durationLabel: '22h 00m',
    lastUpdated: 'December 2026',
    isNew: true,
    isFeatured: true,
    thumbnailUrl: '/src/assets/images/course_ai_engineering_1796569152625.jpg',
    instructor: {
      name: 'Dr. Aris Thorne',
      title: 'Head of Applied AI',
      company: 'Veridian Labs',
      bio: 'Aris holds a PhD in computational linguistics and leads production agent systems serving enterprise knowledge bases. He focuses on evaluation-driven AI engineering.',
      initials: 'AT',
      totalStudents: 54300,
      coursesCount: 5,
      rating: 4.9,
    },
    learningOutcomes: [
      'Architect hybrid vector + lexical search pipelines with reciprocal rank fusion and reranking',
      'Design constrained JSON schemas and reliable function-calling loops with recovery',
      'Build automated evaluation suites measuring faithfulness, latency, and token cost',
      'Deploy streaming multi-step agents with human-in-the-loop approval checkpoints',
    ],
    modules: [
      {
        id: 'mod-ai-1',
        title: '01. Retrieval Architecture & Grounding',
        description: 'Go beyond naive chunking with hybrid search and metadata filtering.',
        lessons: [
          {
            id: 'ai-1-1',
            title: 'Semantic Chunking & Hybrid BM25 + Vector Fusion',
            duration: '19:40',
            durationMinutes: 20,
            isFreePreview: true,
            summary:
              'Combine dense embeddings with exact keyword scoring to preserve recall on identifiers, codes, and domain jargon.',
            keyTakeaways: [
              'Implement Reciprocal Rank Fusion (RRF) across sparse and dense retrievers',
              'Attach hierarchical document breadcrumbs to every embedded chunk',
            ],
            codeSnippet: {
              language: 'typescript',
              filename: 'src/rag/rrf.ts',
              code: `export function reciprocalRankFusion(
  rankings: string[][],
  k = 60
): Array<{ id: string; score: number }> {
  const scores = new Map<string, number>();
  for (const list of rankings) {
    list.forEach((docId, idx) => {
      scores.set(docId, (scores.get(docId) ?? 0) + 1 / (k + idx + 1));
    });
  }
  return [...scores.entries()]
    .map(([id, score]) => ({ id, score }))
    .sort((a, b) => b.score - a.score);
}`,
            },
            resources: [
              { id: 'res-ai-1', title: 'Hybrid RAG Notebook & Dataset', fileType: 'ZIP', size: '4.8 MB' },
            ],
          },
          {
            id: 'ai-1-2',
            title: 'Cross-Encoder Reranking & Context Compression',
            duration: '21:05',
            durationMinutes: 21,
            summary:
              'Maximize answer precision while keeping prompt token budgets predictable under load.',
            keyTakeaways: [
              'Filter top-50 candidates down to the highest-signal top-6 passages',
              'Measure citation coverage across generated claims',
            ],
            resources: [
              { id: 'res-ai-2', title: 'Reranker Latency Benchmark', fileType: 'PDF', size: '780 KB' },
            ],
          },
        ],
      },
      {
        id: 'mod-ai-2',
        title: '02. Tool Calling, State Machines & Evals',
        description: 'Turn fragile prompt chains into testable, deterministic software.',
        lessons: [
          {
            id: 'ai-2-1',
            title: 'Bounded Agent Loops & Schema Guardrails',
            duration: '25:15',
            durationMinutes: 25,
            summary:
              'Prevent runaway tool invocations with step budgets, schema validation, and explicit fallback paths.',
            keyTakeaways: [
              'Enforce typed tool arguments and dry-run permission checks',
              'Stream structured progress events back to the client UI',
            ],
            resources: [
              { id: 'res-ai-3', title: 'Agent Loop Reference Implementation', fileType: 'TS', size: '34 KB' },
            ],
          },
          {
            id: 'ai-2-2',
            title: 'Golden Datasets & Regression CI for Prompts',
            duration: '23:30',
            durationMinutes: 24,
            summary:
              'Build deterministic and LLM-as-judge evaluators so prompt edits never silently break production accuracy.',
            keyTakeaways: [
              'Curate adversarial edge-case test fixtures from real traces',
              'Track accuracy vs cost Pareto curves across model upgrades',
            ],
            resources: [
              { id: 'res-ai-4', title: 'Eval Harness Starter Kit', fileType: 'ZIP', size: '2.1 MB' },
            ],
          },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-ai-1',
        author: 'Devon Brooks',
        role: 'ML Platform Lead at FinStack',
        rating: 5,
        date: '5 days ago',
        comment:
          'Finally an AI course built for software engineers. The eval harness and bounded tool-loop sections went straight into our production codebase.',
      },
    ],
  },
  {
    id: 'product-strategy-saas-economics',
    slug: 'product-strategy-saas-economics',
    title: 'Product Strategy & SaaS Unit Economics',
    subtitle:
      'Master pricing architecture, cohort retention modeling, roadmap prioritization, and executive product narratives.',
    category: 'Business',
    level: 'Intermediate',
    classType: 'Self-Paced Video',
    price: 0,
    includedInPro: true,
    isBestClass: true,
    badgeLabel: 'Best Class',
    rating: 4.9,
    reviewCount: 2140,
    studentsCount: 24100,
    durationHours: 6.75,
    durationLabel: '6h 45m',
    lastUpdated: 'September 2026',
    isFeatured: true,
    thumbnailUrl: '/src/assets/images/course_product_strategy_1796569152463.jpg',
    instructor: {
      name: 'Claire Beaumont',
      title: 'VP of Product Strategy',
      company: 'MetricFlow',
      bio: 'Claire has scaled three B2B SaaS products from seed stage to $50M+ ARR. She teaches practical financial literacy and strategic decision frameworks for product builders.',
      initials: 'CB',
      totalStudents: 38700,
      coursesCount: 3,
      rating: 4.9,
    },
    learningOutcomes: [
      'Model LTV:CAC, net dollar retention, and payback periods with spreadsheet precision',
      'Structure value-metric pricing tiers that expand naturally with customer usage',
      'Run quarterly roadmap trade-off reviews grounded in opportunity cost',
      'Write concise 6-page product strategy memos that align leadership and engineering',
    ],
    modules: [
      {
        id: 'mod-ps-1',
        title: '01. SaaS Economics & Cohort Analysis',
        description: 'Decode the financial engine behind compounding software businesses.',
        lessons: [
          {
            id: 'ps-1-1',
            title: 'Reading Net Dollar Retention & Logo Churn Cohorts',
            duration: '16:10',
            durationMinutes: 16,
            isFreePreview: true,
            summary:
              'Spot hidden retention decay masked by top-line revenue growth and build clean cohort heatmaps.',
            keyTakeaways: [
              'Distinguish gross retention from expansion-driven net retention',
              'Calculate true CAC payback adjusted for gross margin',
            ],
            resources: [
              { id: 'res-ps-1', title: 'SaaS Cohort Modeling Template', fileType: 'XLSX', size: '540 KB' },
            ],
          },
          {
            id: 'ps-1-2',
            title: 'Packaging, Tiers & Value Metrics',
            duration: '18:30',
            durationMinutes: 19,
            summary:
              'Choose pricing axes that capture customer value without creating friction for early adopters.',
            keyTakeaways: [
              'Benchmark seat-based vs usage-based vs hybrid pricing mechanics',
              'Run willingness-to-pay interviews with Van Westendorp analysis',
            ],
            resources: [
              { id: 'res-ps-2', title: 'Pricing Audit Worksheet', fileType: 'PDF', size: '410 KB' },
            ],
          },
        ],
      },
      {
        id: 'mod-ps-2',
        title: '02. Strategic Execution & Product Memos',
        description: 'Turn customer discovery into sharp, defensible quarterly bets.',
        lessons: [
          {
            id: 'ps-2-1',
            title: 'The 6-Page Strategy Narrative',
            duration: '14:50',
            durationMinutes: 15,
            summary:
              'Replace vague slide decks with structured written arguments backed by customer evidence.',
            keyTakeaways: [
              'Frame clear non-goals to protect engineering focus',
              'Pair leading behavioral metrics with lagging revenue outcomes',
            ],
            resources: [
              { id: 'res-ps-3', title: 'Product Strategy Memo Template', fileType: 'DOCX', size: '120 KB' },
            ],
          },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-ps-1',
        author: 'Daniel Okafor',
        role: 'Senior Product Manager at Canopy',
        rating: 5,
        date: '3 weeks ago',
        comment:
          'Incredible that this course is free. The cohort retention spreadsheet template alone transformed how I present quarterly reviews.',
      },
    ],
  },
  {
    id: 'technical-growth-analytics',
    slug: 'technical-growth-analytics',
    title: 'Technical Growth & Demand Analytics',
    subtitle:
      'Build self-serve attribution pipelines, high-converting onboarding funnels, and statistically valid A/B experiments.',
    category: 'Marketing',
    level: 'Beginner',
    classType: 'Self-Paced Video',
    price: 49,
    originalPrice: 79,
    includedInPro: true,
    rating: 4.7,
    reviewCount: 640,
    studentsCount: 8940,
    durationHours: 9.3,
    durationLabel: '9h 20m',
    lastUpdated: 'November 2026',
    isFeatured: true,
    thumbnailUrl: '/src/assets/images/course_growth_marketing_1796569153380.jpg',
    instructor: {
      name: 'Nadia Patel',
      title: 'Director of Growth Engineering',
      company: 'Beacon Analytics',
      bio: 'Nadia specializes in product-led growth instrumentation, experimentation statistics, and technical SEO for developer and B2B software platforms.',
      initials: 'NP',
      totalStudents: 19400,
      coursesCount: 2,
      rating: 4.7,
    },
    learningOutcomes: [
      'Design clean event tracking schemas with strict naming conventions and identity stitching',
      'Compute statistical power, minimum detectable effect, and confidence intervals for A/B tests',
      'Optimize activation funnels by measuring time-to-first-value across user segments',
      'Build programmatic SEO and organic content loops that compound sustainably',
    ],
    modules: [
      {
        id: 'mod-tg-1',
        title: '01. Instrumentation & Activation Funnels',
        description: 'Capture trustworthy behavioral telemetry without noisy dashboards.',
        lessons: [
          {
            id: 'tg-1-1',
            title: 'Designing an Object-Action Event Taxonomy',
            duration: '13:45',
            durationMinutes: 14,
            isFreePreview: true,
            summary:
              'Establish durable event schemas that survive product redesigns and scale cleanly across web and mobile.',
            keyTakeaways: [
              'Standardize snake_case object-action event naming across engineering and growth',
              'Separate anonymous session stitching from authenticated workspace traits',
            ],
            resources: [
              { id: 'res-tg-1', title: 'Tracking Plan Blueprint', fileType: 'CSV', size: '32 KB' },
            ],
          },
          {
            id: 'tg-1-2',
            title: 'Experimentation Math Without P-Hacking',
            duration: '17:20',
            durationMinutes: 17,
            summary:
              'Avoid peeking bias and false positives with pre-committed sample sizes and sequential testing.',
            keyTakeaways: [
              'Calculate required sample size before launching onboarding experiments',
              'Evaluate guardrail metrics alongside primary conversion lift',
            ],
            resources: [
              { id: 'res-tg-2', title: 'Sample Size Calculator Sheet', fileType: 'XLSX', size: '190 KB' },
            ],
          },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-tg-1',
        author: 'Rachel Lin',
        role: 'Growth Lead at FormCraft',
        rating: 5,
        date: '1 month ago',
        comment:
          'Bridges the gap between marketing intuition and real data engineering. Clear, practical, and zero buzzwords.',
      },
    ],
  },
  {
    id: 'web-performance-browser-internals',
    slug: 'web-performance-browser-internals',
    title: 'Modern Web Performance & Browser Internals',
    subtitle:
      'Master critical rendering paths, Core Web Vitals, V8 memory profiling, and sub-50ms interaction budgets.',
    category: 'Development',
    level: 'Advanced',
    classType: 'Self-Paced Video',
    price: 0,
    includedInPro: true,
    isBestClass: true,
    badgeLabel: 'Best Class',
    rating: 4.9,
    reviewCount: 890,
    studentsCount: 10320,
    durationHours: 8.15,
    durationLabel: '8h 10m',
    lastUpdated: 'December 2026',
    isNew: true,
    isFeatured: true,
    thumbnailUrl: '/src/assets/images/course_web_performance_1796569154296.jpg',
    instructor: {
      name: 'Kenji Takahashi',
      title: 'Principal Frontend Engineer',
      company: 'Chronos Web',
      bio: 'Kenji works on browser rendering engines and high-frequency web applications, helping teams eliminate layout thrashing and achieve 60fps interactions.',
      initials: 'KT',
      totalStudents: 24500,
      coursesCount: 3,
      rating: 4.9,
    },
    learningOutcomes: [
      'Read Chrome DevTools Flamegraphs to pinpoint long tasks and layout recalculation storms',
      'Optimize Largest Contentful Paint (LCP) with priority hints, font preloading, and edge caching',
      'Eliminate Interaction to Next Paint (INP) jank by yielding to the main thread',
      'Debug detached DOM nodes and closure memory leaks using heap snapshots',
    ],
    modules: [
      {
        id: 'mod-wp-1',
        title: '01. The Rendering Pipeline & Compositor Thread',
        description: 'Understand style, layout, paint, and composite layers inside modern browsers.',
        lessons: [
          {
            id: 'wp-1-1',
            title: 'Avoiding Forced Synchronous Layouts',
            duration: '16:30',
            durationMinutes: 17,
            isFreePreview: true,
            summary:
              'Identify read-after-write DOM patterns that stall animation frames and batch geometry reads cleanly.',
            keyTakeaways: [
              'Animate only transform, opacity, and filter on the compositor thread',
              'Use CSS contain and content-visibility for large virtualized lists',
            ],
            codeSnippet: {
              language: 'typescript',
              filename: 'src/perf/yieldToMain.ts',
              code: `export async function yieldToMain(): Promise<void> {
  if ('scheduler' in globalThis && 'yield' in (globalThis as any).scheduler) {
    return (globalThis as any).scheduler.yield();
  }
  return new Promise((resolve) => setTimeout(resolve, 0));
}`,
            },
            resources: [
              { id: 'res-wp-1', title: 'Performance Trace Case Studies', fileType: 'JSON', size: '6.4 MB' },
            ],
          },
          {
            id: 'wp-1-2',
            title: 'Eliminating INP Latency in React Apps',
            duration: '19:45',
            durationMinutes: 20,
            summary:
              'Split heavy state updates with transitions, web workers, and fine-grained subscriptions.',
            keyTakeaways: [
              'Offload heavy filtering and syntax highlighting to Web Workers',
              'Measure real-user P75 INP using the PerformanceObserver API',
            ],
            resources: [
              { id: 'res-wp-2', title: 'Web Worker Offload Example', fileType: 'TS', size: '14 KB' },
            ],
          },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-wp-1',
        author: 'Tomasz Kowalski',
        role: 'Frontend Architect at Gridline',
        rating: 5,
        date: '4 days ago',
        comment:
          'We cut our P75 INP from 280ms down to 64ms within a week of applying the scheduler.yield and flamegraph techniques.',
      },
    ],
  },
  {
    id: 'prompt-evals-vector-databases',
    slug: 'prompt-evals-vector-databases',
    title: 'Vector Databases & Semantic Search Systems',
    subtitle:
      'Design HNSW indexes, quantization trade-offs, and multi-tenant embedding pipelines from first principles.',
    category: 'AI',
    level: 'Intermediate',
    classType: 'Live Interactive Class',
    liveSchedule: 'Wednesdays · 5:00 PM UTC',
    price: 79,
    originalPrice: 119,
    includedInPro: true,
    badgeLabel: 'Bestseller',
    rating: 4.8,
    reviewCount: 410,
    studentsCount: 5230,
    durationHours: 11.5,
    durationLabel: '11h 30m',
    lastUpdated: 'August 2026',
    artworkVariant: 'architecture-grid',
    instructor: {
      name: 'Dr. Aris Thorne',
      title: 'Head of Applied AI',
      company: 'Veridian Labs',
      bio: 'Aris holds a PhD in computational linguistics and leads production agent systems serving enterprise knowledge bases.',
      initials: 'AT',
      totalStudents: 54300,
      coursesCount: 5,
      rating: 4.9,
    },
    learningOutcomes: [
      'Tune HNSW efSearch and M parameters to balance recall@10 against p99 latency',
      'Apply scalar and binary quantization to cut vector RAM footprint by 4x–16x',
      'Isolate multi-tenant namespaces securely with pre-filtering indexes',
    ],
    modules: [
      {
        id: 'mod-vd-1',
        title: '01. Approximate Nearest Neighbor Indexing',
        description: 'Explore IVF, HNSW graphs, and distance metrics.',
        lessons: [
          {
            id: 'vd-1-1',
            title: 'Cosine vs Dot Product vs L2 Distance',
            duration: '15:00',
            durationMinutes: 15,
            isFreePreview: true,
            summary:
              'Choose the mathematically sound similarity metric for normalized and unnormalized embedding spaces.',
            keyTakeaways: [
              'Understand why normalized vectors make cosine and dot product equivalent',
              'Benchmark recall degradation under product quantization',
            ],
            resources: [
              { id: 'res-vd-1', title: 'HNSW Visualizer Notebook', fileType: 'ZIP', size: '1.8 MB' },
            ],
          },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-vd-1',
        author: 'Lucas Meyer',
        role: 'Data Engineer at VaultSearch',
        rating: 5,
        date: '2 months ago',
        comment:
          'Crystal-clear explanation of HNSW graph traversal and quantization memory math.',
      },
    ],
  },
  {
    id: 'editorial-typography-motion',
    slug: 'editorial-typography-motion',
    title: 'Editorial Typography & Motion Choreography',
    subtitle:
      'Craft authoritative web typography, Swiss grid layouts, and purposeful micro-interactions under 200ms.',
    category: 'Design',
    level: 'Beginner',
    classType: 'Self-Paced Video',
    price: 0,
    includedInPro: true,
    rating: 4.8,
    reviewCount: 730,
    studentsCount: 12800,
    durationHours: 5.5,
    durationLabel: '5h 30m',
    lastUpdated: 'November 2026',
    isNew: true,
    artworkVariant: 'typography-matrix',
    instructor: {
      name: 'Soren Lindqvist',
      title: 'Staff Design Technologist',
      company: 'Kinetix Studio',
      bio: 'Soren bridges product design and frontend engineering with a focus on typographic craft and interaction precision.',
      initials: 'SL',
      totalStudents: 28900,
      coursesCount: 3,
      rating: 4.9,
    },
    learningOutcomes: [
      'Pair display and prose typefaces with deliberate contrast and line-measure discipline',
      'Construct asymmetric editorial grids that adapt gracefully from 375px to 1440px',
      'Design GPU-composited easing curves and reduced-motion fallbacks',
    ],
    modules: [
      {
        id: 'mod-et-1',
        title: '01. Swiss Grid Foundations for the Web',
        description: 'Translate classic modular grids into CSS Grid and fluid clamping.',
        lessons: [
          {
            id: 'et-1-1',
            title: 'Fluid Type Clamping & Line Measure',
            duration: '12:50',
            durationMinutes: 13,
            isFreePreview: true,
            summary:
              'Keep reading widths between 60 and 75 characters while scaling display headings smoothly.',
            keyTakeaways: [
              'Use CSS clamp() for predictable fluid typography without breakpoint jumps',
              'Prevent orphan headline words with text-wrap: balance',
            ],
            resources: [
              { id: 'res-et-1', title: 'Editorial Grid CSS Starter', fileType: 'CSS', size: '12 KB' },
            ],
          },
        ],
      },
    ],
    reviews: [
      {
        id: 'rev-et-1',
        author: 'Elena Gomez',
        role: 'Brand Designer at Monograph',
        rating: 5,
        date: '3 weeks ago',
        comment:
          'Short, focused, and immediately applicable. Every single rule improved how I structure landing pages.',
      },
    ],
  },
];

export const INITIAL_QA_THREADS: Record<string, QAQuestion[]> = {
  'fs-1-1': [
    {
      id: 'qa-1',
      lessonId: 'fs-1-1',
      author: 'Jordan Hayes',
      role: 'Full-Stack Developer',
      question:
        'When returning Result<T, E> from service methods, do you recommend mapping HTTP status codes inside the controller or attaching a status field directly on the error object?',
      createdAt: '2 days ago',
      replies: [
        {
          id: 'qar-1',
          author: 'Elena Rostova',
          isInstructor: true,
          body: 'Keep HTTP status codes strictly at the transport/controller layer. Your domain error should only carry semantic codes like "INSUFFICIENT_FUNDS" or "RESOURCE_LOCKED" so the same service works cleanly in CLI workers or queue consumers.',
          createdAt: '1 day ago',
        },
      ],
    },
    {
      id: 'qa-2',
      lessonId: 'fs-1-1',
      author: 'Amara Osei',
      role: 'Backend Engineer',
      question:
        'Does Zod or Valibot work better when sharing schemas with a React frontend bundle?',
      createdAt: '5 days ago',
      replies: [
        {
          id: 'qar-2',
          author: 'Elena Rostova',
          isInstructor: true,
          body: 'Both work well—Valibot tree-shakes more aggressively for client bundles, while Zod has slightly richer ecosystem integrations. The boundary principle remains identical either way.',
          createdAt: '4 days ago',
        },
      ],
    },
  ],
  'ds-1-1': [
    {
      id: 'qa-3',
      lessonId: 'ds-1-1',
      author: 'Mei Chen',
      role: 'UI Engineer',
      question:
        'How many neutral steps do you usually keep in your primitive gray scale before mapping to semantic tokens?',
      createdAt: '3 days ago',
      replies: [
        {
          id: 'qar-3',
          author: 'Soren Lindqvist',
          isInstructor: true,
          body: 'Eleven steps (50 through 950) gives plenty of headroom for subtle surface deltas without inventing one-off hex codes later.',
          createdAt: '2 days ago',
        },
      ],
    },
  ],
};

export const CATEGORIES: Array<{
  name: 'Development' | 'Design' | 'AI' | 'Business' | 'Marketing';
  description: string;
  courseCount: number;
}> = [
  { name: 'Development', description: 'Systems, TypeScript, Web Performance', courseCount: 2 },
  { name: 'Design', description: 'Design Systems, Figma, Typography', courseCount: 2 },
  { name: 'AI', description: 'LLM Agents, RAG, Vector Search', courseCount: 2 },
  { name: 'Business', description: 'SaaS Economics, Product Strategy', courseCount: 1 },
  { name: 'Marketing', description: 'Growth Analytics, Experimentation', courseCount: 1 },
];
