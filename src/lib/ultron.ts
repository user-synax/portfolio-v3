/**
 * Ultron 2027 — 52 weekly micro-project missions, sourced from the
 * "Ultron Projects" Notion database. All summary fields are public
 * (build-in-public): concepts, acceptance criteria, hours, progress,
 * learning/review notes, and links.
 *
 * Live path: when NOTION_TOKEN is set (server-only env, see .env.example)
 * and the database is shared with that integration, missions are fetched
 * from the Notion REST API and cached for 1h — edit anything in Notion and
 * the site follows within the hour. Mission page bodies (the weekly
 * template: objective, 7-day execution, definition of done, notes) are
 * fetched per detail page via the Blocks API, also cached 1h.
 *
 * shortcut: until the token is configured (or on any API failure) the
 * snapshot below renders — the full 52-row plan as of Dec 2026, with the
 * generic mission-template body generated from its fields. Upgrade path:
 * on-demand revalidation if hourly staleness ever matters.
 */

import { format, parse } from "date-fns";

/** Status dot colors from the design.md semantic tokens (+ accent). */
export const STATUS_DOT: Record<string, string> = {
  Shipped: "bg-[#4ade80]",
  Building: "bg-accent",
  Testing: "bg-[#fbbf24]",
  Deferred: "bg-faint",
};

/** ISO `YYYY-MM-DD` → `1 Jan` / `7 Jan 2027`, parsed explicitly (blogs pattern). */
export function shortDate(iso: string, withYear: boolean): string {
  if (!iso) return "";
  const d = parse(iso.slice(0, 10), "yyyy-MM-dd", new Date());
  return format(d, withYear ? "d MMM yyyy" : "d MMM");
}

export type UltronMission = {
  week: number;
  /** Full Notion title, e.g. "UL-01 · Throttle". */
  project: string;
  build: string;
  coreConcepts: string;
  acceptanceCriteria: string;
  discipline: string;
  difficulty: string;
  phase: string;
  priority: string;
  status: string;
  start: string;
  deadline: string;
  targetHours: number;
  actualHours: number;
  progress: number;
  learningNotes: string;
  reviewNotes: string;
  /** Notion page id — present only on live fetches (drives body loading). */
  id?: string;
  githubUrl?: string;
  demoUrl?: string;
  caseStudyUrl?: string;
};

/** "UL-01 · Throttle" → "ul-01-throttle" (detail-page route segment). */
export function missionSlug(mission: UltronMission): string {
  return mission.project
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const DATABASE_ID =
  process.env.NOTION_ULTRON_DATABASE_ID || "4311a5c7-7e13-8181-9c3c-c74db26dc7af";

type SnapshotMission = Omit<
  UltronMission,
  "id" | "coreConcepts" | "acceptanceCriteria" | "learningNotes" | "reviewNotes" | "actualHours" | "progress" | "githubUrl" | "demoUrl" | "caseStudyUrl"
> & { concepts: string; criteria: string };

const ULTRON_RAW: SnapshotMission[] = [
  { week: 1, project: "UL-01 · Throttle", build: "Rate-limiting middleware and dashboard", concepts: "Token bucket, sliding window, Redis, concurrency", criteria: "Compare two algorithms under a scripted burst.", discipline: "System Design", difficulty: "Foundation", phase: "Q1", priority: "Flagship", status: "Not started", start: "2027-01-01", deadline: "2027-01-07", targetHours: 13 },
  { week: 2, project: "UL-02 · Switchboard", build: "Feature flag service", concepts: "SDK design, deterministic hashing, configuration management", criteria: "Create flags and demonstrate consistent percentage rollouts.", discipline: "Development", difficulty: "Foundation", phase: "Q1", priority: "Standard", status: "Not started", start: "2027-01-08", deadline: "2027-01-14", targetHours: 13 },
  { week: 3, project: "UL-03 · Prefix", build: "Autocomplete engine", concepts: "Trie, prefix search, ranking", criteria: "Implement ranked prefix lookup and compare with linear search.", discipline: "DSA", difficulty: "Foundation", phase: "Q1", priority: "Standard", status: "Not started", start: "2027-01-15", deadline: "2027-01-21", targetHours: 13 },
  { week: 4, project: "UL-04 · AuthLab", build: "Local authentication security lab", concepts: "Session fixation, JWT, CSRF, cookies, rotation", criteria: "Demonstrate corrected session behavior with regression tests.", discipline: "Cybersecurity / AppSec", difficulty: "Foundation", phase: "Q1", priority: "Standard", status: "Not started", start: "2027-01-22", deadline: "2027-01-28", targetHours: 13 },
  { week: 5, project: "UL-05 · Extractor", build: "Document-to-JSON converter", concepts: "Structured outputs, schema validation, prompting", criteria: "Extract one document type and validate ten samples.", discipline: "AI-driven Development", difficulty: "Foundation", phase: "Q1", priority: "Standard", status: "Not started", start: "2027-01-29", deadline: "2027-02-04", targetHours: 13 },
  { week: 6, project: "UL-06 · WorkerBee", build: "Background job system", concepts: "Queues, workers, retries, dead-letter queues", criteria: "Run one queue and two workers with retry and failure handling.", discipline: "System Design", difficulty: "Foundation", phase: "Q1", priority: "Flagship", status: "Not started", start: "2027-02-05", deadline: "2027-02-11", targetHours: 13 },
  { week: 7, project: "UL-07 · OfflineKit", build: "Offline-first notes", concepts: "IndexedDB, service workers, conflict resolution", criteria: "Edit offline, reconnect and resolve a simple conflict.", discipline: "Development", difficulty: "Foundation", phase: "Q1", priority: "Standard", status: "Not started", start: "2027-02-12", deadline: "2027-02-18", targetHours: 13 },
  { week: 8, project: "UL-08 · Pathfinder", build: "Route-finding simulator", concepts: "Dijkstra, A*, BFS, DFS", criteria: "Compare algorithms on a grid by visited cells and path cost.", discipline: "DSA", difficulty: "Foundation", phase: "Q1", priority: "Standard", status: "Not started", start: "2027-02-19", deadline: "2027-02-25", targetHours: 13 },
  { week: 9, project: "UL-09 · AccessGuard", build: "Authorization regression testing tool", concepts: "RBAC, IDOR, BOLA, permission matrices", criteria: "Test local API across two users and roles; verify fixes.", discipline: "Cybersecurity / AppSec", difficulty: "Foundation", phase: "Q1", priority: "Flagship", status: "Not started", start: "2027-02-26", deadline: "2027-03-04", targetHours: 13 },
  { week: 10, project: "UL-10 · Semantic", build: "Meaning-based search", concepts: "Embeddings, vector search, cosine similarity", criteria: "Compare semantic and keyword results on ten queries.", discipline: "AI-driven Development", difficulty: "Foundation", phase: "Q1", priority: "Standard", status: "Not started", start: "2027-03-05", deadline: "2027-03-11", targetHours: 13 },
  { week: 11, project: "UL-11 · CacheForge", build: "Caching service", concepts: "TTL, eviction, invalidation, stampede", criteria: "Implement bounded cache and request coalescing; measure latency.", discipline: "System Design", difficulty: "Foundation", phase: "Q1", priority: "Standard", status: "Not started", start: "2027-03-12", deadline: "2027-03-18", targetHours: 13 },
  { week: 12, project: "UL-12 · TopK", build: "Streaming trending keywords", concepts: "Heaps, hash maps, streaming algorithms", criteria: "Maintain top-k for a bounded window and verify against sorting.", discipline: "DSA", difficulty: "Foundation", phase: "Q1", priority: "Standard", status: "Not started", start: "2027-03-19", deadline: "2027-03-25", targetHours: 13 },
  { week: 13, project: "UL-13 · FormEngine", build: "Schema-driven form builder", concepts: "Recursive rendering, validation, state management", criteria: "Render nested fields for a limited JSON schema subset.", discipline: "Development", difficulty: "Foundation", phase: "Q1", priority: "Standard", status: "Not started", start: "2027-03-26", deadline: "2027-04-01", targetHours: 13 },
  { week: 14, project: "UL-14 · PolicyShield", build: "Browser security policy playground", concepts: "XSS prevention, CSP, CORS, headers", criteria: "Compare safe and unsafe local configurations with tests.", discipline: "Cybersecurity / AppSec", difficulty: "Intermediate", phase: "Q2", priority: "Standard", status: "Not started", start: "2027-04-02", deadline: "2027-04-08", targetHours: 13 },
  { week: 15, project: "UL-15 · PayOnce", build: "Simulated payment API", concepts: "Idempotency, atomic operations, race conditions", criteria: "Prove concurrent duplicate requests cause one simulated charge.", discipline: "System Design", difficulty: "Intermediate", phase: "Q2", priority: "Standard", status: "Not started", start: "2027-04-09", deadline: "2027-04-15", targetHours: 13 },
  { week: 16, project: "UL-16 · Recall", build: "Document Q&A with citations", concepts: "RAG, chunking, retrieval, grounding", criteria: "Answer questions over five documents with citations and abstention.", discipline: "AI-driven Development", difficulty: "Intermediate", phase: "Q2", priority: "Standard", status: "Not started", start: "2027-04-16", deadline: "2027-04-22", targetHours: 13 },
  { week: 17, project: "UL-17 · TimeSlot", build: "Resource scheduling optimizer", concepts: "Interval scheduling, greedy algorithms, binary search", criteria: "Find non-overlapping intervals and compare with brute force.", discipline: "DSA", difficulty: "Intermediate", phase: "Q2", priority: "Standard", status: "Not started", start: "2027-04-23", deadline: "2027-04-29", targetHours: 13 },
  { week: 18, project: "UL-18 · SyncPad", build: "Collaborative editor", concepts: "CRDTs, WebSockets, synchronization", criteria: "Synchronize one document across two browsers with Yjs.", discipline: "Development", difficulty: "Intermediate", phase: "Q2", priority: "Standard", status: "Not started", start: "2027-04-30", deadline: "2027-05-06", targetHours: 13 },
  { week: 19, project: "UL-19 · FileSentinel", build: "Secure upload gateway", concepts: "MIME validation, file signatures, isolation", criteria: "Allowlist two file types and quarantine mismatches.", discipline: "Cybersecurity / AppSec", difficulty: "Intermediate", phase: "Q2", priority: "Standard", status: "Not started", start: "2027-05-07", deadline: "2027-05-13", targetHours: 13 },
  { week: 20, project: "UL-20 · Broadcast", build: "Pub/sub event broker", concepts: "Fan-out, backpressure, delivery", criteria: "Deliver topic events to multiple local subscribers with bounded queues.", discipline: "System Design", difficulty: "Intermediate", phase: "Q2", priority: "Standard", status: "Not started", start: "2027-05-14", deadline: "2027-05-20", targetHours: 13 },
  { week: 21, project: "UL-21 · EvalBench", build: "LLM evaluation dashboard", concepts: "Evaluation datasets, scoring, latency, hallucinations", criteria: "Compare two prompts or models on a fixed test set.", discipline: "AI-driven Development", difficulty: "Intermediate", phase: "Q2", priority: "Flagship", status: "Not started", start: "2027-05-21", deadline: "2027-05-27", targetHours: 13 },
  { week: 22, project: "UL-22 · DepGraph", build: "Dependency graph analyzer", concepts: "Directed graphs, topological sorting, cycle detection", criteria: "Detect cycles and render install order.", discipline: "DSA", difficulty: "Intermediate", phase: "Q2", priority: "Standard", status: "Not started", start: "2027-05-28", deadline: "2027-06-03", targetHours: 13 },
  { week: 23, project: "UL-23 · A11yLens", build: "Accessibility audit dashboard", concepts: "DOM analysis, accessibility, automated testing", criteria: "Audit a local sample page and report actionable findings.", discipline: "Development", difficulty: "Intermediate", phase: "Q2", priority: "Standard", status: "Not started", start: "2027-06-04", deadline: "2027-06-10", targetHours: 13 },
  { week: 24, project: "UL-24 · RequestGuard", build: "Local SSRF prevention lab", concepts: "URL validation, outbound policies, redirects", criteria: "Verify outbound allowlist and redirect restrictions with local mock services.", discipline: "Cybersecurity / AppSec", difficulty: "Intermediate", phase: "Q2", priority: "Standard", status: "Not started", start: "2027-06-11", deadline: "2027-06-17", targetHours: 13 },
  { week: 25, project: "UL-25 · HashRing", build: "Distributed allocation simulator", concepts: "Consistent hashing, virtual nodes, partitioning", criteria: "Measure key movement on node changes versus modulo hashing.", discipline: "System Design", difficulty: "Intermediate", phase: "Q2", priority: "Flagship", status: "Not started", start: "2027-06-18", deadline: "2027-06-24", targetHours: 13 },
  { week: 26, project: "UL-26 · ReviewBot", build: "AI code reviewer", concepts: "Static analysis, contextual prompting, structured feedback", criteria: "Review small diffs and verify findings against known issues.", discipline: "AI-driven Development", difficulty: "Intermediate", phase: "Q2", priority: "Standard", status: "Not started", start: "2027-06-25", deadline: "2027-07-01", targetHours: 13 },
  { week: 27, project: "UL-27 · BloomGate", build: "Probabilistic duplicate detector", concepts: "Bloom filters, hashing, false positives", criteria: "Measure false positives at different capacities.", discipline: "DSA", difficulty: "Advanced", phase: "Q3", priority: "Standard", status: "Not started", start: "2027-07-02", deadline: "2027-07-08", targetHours: 13 },
  { week: 28, project: "UL-28 · Replica", build: "Replication simulator", concepts: "Replication lag, eventual consistency, failover", criteria: "Simulate primary and two replicas with delayed writes and failover.", discipline: "System Design", difficulty: "Advanced", phase: "Q3", priority: "Standard", status: "Not started", start: "2027-07-09", deadline: "2027-07-15", targetHours: 13 },
  { week: 29, project: "UL-29 · SecretWatch", build: "Secret detection CLI", concepts: "Entropy, regex, Git hooks, secret management", criteria: "Scan synthetic fixtures, redact findings and demonstrate pre-commit check.", discipline: "Cybersecurity / AppSec", difficulty: "Advanced", phase: "Q3", priority: "Standard", status: "Not started", start: "2027-07-16", deadline: "2027-07-22", targetHours: 13 },
  { week: 30, project: "UL-30 · TabSpace", build: "Developer workspace browser extension", concepts: "Browser APIs, extension architecture, background scripts", criteria: "Save and restore named groups of tabs.", discipline: "Development", difficulty: "Advanced", phase: "Q3", priority: "Standard", status: "Not started", start: "2027-07-23", deadline: "2027-07-29", targetHours: 13 },
  { week: 31, project: "UL-31 · ToolPilot", build: "Assistant with approved tools", concepts: "Function calling, agent state, permission boundaries", criteria: "Expose two harmless tools with approval and execution logs.", discipline: "AI-driven Development", difficulty: "Advanced", phase: "Q3", priority: "Standard", status: "Not started", start: "2027-07-30", deadline: "2027-08-05", targetHours: 13 },
  { week: 32, project: "UL-32 · QueryCore", build: "Mini relational query engine", concepts: "Parsing, hash joins, query execution", criteria: "Support tiny SELECT/WHERE/JOIN subset over JSON fixtures.", discipline: "DSA", difficulty: "Advanced", phase: "Q3", priority: "Flagship", status: "Not started", start: "2027-08-06", deadline: "2027-08-12", targetHours: 13 },
  { week: 33, project: "UL-33 · SagaFlow", build: "Order workflow simulator", concepts: "Saga, compensation, orchestration", criteria: "Inject a workflow failure and demonstrate compensation.", discipline: "System Design", difficulty: "Advanced", phase: "Q3", priority: "Standard", status: "Not started", start: "2027-08-13", deadline: "2027-08-19", targetHours: 13 },
  { week: 34, project: "UL-34 · TenantGuard", build: "Multi-tenant isolation tests", concepts: "Authorization, isolation, row-level security", criteria: "Prove cross-tenant reads and writes are blocked in a test API.", discipline: "Cybersecurity / AppSec", difficulty: "Advanced", phase: "Q3", priority: "Flagship", status: "Not started", start: "2027-08-20", deadline: "2027-08-26", targetHours: 13 },
  { week: 35, project: "UL-35 · PulseSDK", build: "Browser performance SDK", concepts: "Performance API, batching, sampling, SDK design", criteria: "Collect two metrics and batch events to a local endpoint.", discipline: "Development", difficulty: "Advanced", phase: "Q3", priority: "Standard", status: "Not started", start: "2027-08-27", deadline: "2027-09-02", targetHours: 13 },
  { week: 36, project: "UL-36 · PromptShield", build: "LLM security evaluation lab", concepts: "Prompt injection, untrusted inputs, tool restrictions", criteria: "Evaluate synthetic injection fixtures against restricted mock tools.", discipline: "AI-driven Development", difficulty: "Advanced", phase: "Q3", priority: "Flagship", status: "Not started", start: "2027-09-03", deadline: "2027-09-09", targetHours: 13 },
  { week: 37, project: "UL-37 · Compress", build: "File compression utility", concepts: "Huffman coding, priority queues, binary trees", criteria: "Encode/decode losslessly and measure ratios.", discipline: "DSA", difficulty: "Advanced", phase: "Q3", priority: "Standard", status: "Not started", start: "2027-09-10", deadline: "2027-09-16", targetHours: 13 },
  { week: 38, project: "UL-38 · IdentityLab", build: "OAuth/OIDC test lab", concepts: "PKCE, state, nonce, token validation", criteria: "Verify invalid callback and token cases are rejected by local test provider.", discipline: "Cybersecurity / AppSec", difficulty: "Advanced", phase: "Q3", priority: "Standard", status: "Not started", start: "2027-09-17", deadline: "2027-09-23", targetHours: 13 },
  { week: 39, project: "UL-39 · ModelRouter", build: "AI API gateway", concepts: "Routing, fallback, token accounting, budgets", criteria: "Route between two providers and enforce request budget.", discipline: "AI-driven Development", difficulty: "Advanced", phase: "Q3", priority: "Standard", status: "Not started", start: "2027-09-24", deadline: "2027-09-30", targetHours: 13 },
  { week: 40, project: "UL-40 · ContractDiff", build: "API specification diff tool", concepts: "OpenAPI, versioning, contract testing", criteria: "Detect breaking endpoint and schema changes using fixtures.", discipline: "Development", difficulty: "Advanced", phase: "Q4", priority: "Standard", status: "Not started", start: "2027-10-01", deadline: "2027-10-07", targetHours: 13 },
  { week: 41, project: "UL-41 · CronCluster", build: "Durable job scheduler", concepts: "Distributed locks, leases, scheduling", criteria: "Run two local workers and recover from stopped worker.", discipline: "System Design", difficulty: "Advanced", phase: "Q4", priority: "Standard", status: "Not started", start: "2027-10-08", deadline: "2027-10-14", targetHours: 13 },
  { week: 42, project: "UL-42 · DiffEngine", build: "Text diff visualization", concepts: "Myers diff, edit distance, sequences", criteria: "Implement line-level diff with reconstruction tests.", discipline: "DSA", difficulty: "Advanced", phase: "Q4", priority: "Standard", status: "Not started", start: "2027-10-15", deadline: "2027-10-21", targetHours: 13 },
  { week: 43, project: "UL-43 · SupplyGuard", build: "Dependency scanner", concepts: "Supply-chain security, lockfiles, advisory data", criteria: "Scan one lockfile format and report remediation.", discipline: "Cybersecurity / AppSec", difficulty: "Advanced", phase: "Q4", priority: "Standard", status: "Not started", start: "2027-10-22", deadline: "2027-10-28", targetHours: 13 },
  { week: 44, project: "UL-44 · QueryMind", build: "Natural-language SQL interface", concepts: "Text-to-SQL, schema grounding, validation", criteria: "Validate SELECT-only queries against read-only sample database.", discipline: "AI-driven Development", difficulty: "Advanced", phase: "Q4", priority: "Standard", status: "Not started", start: "2027-10-29", deadline: "2027-11-04", targetHours: 13 },
  { week: 45, project: "UL-45 · ChunkDrop", build: "Resumable file transfer", concepts: "Chunking, checksums, recovery", criteria: "Interrupt and resume upload, verify final checksum.", discipline: "Development", difficulty: "Advanced", phase: "Q4", priority: "Standard", status: "Not started", start: "2027-11-05", deadline: "2027-11-11", targetHours: 13 },
  { week: 46, project: "UL-46 · EventLedger", build: "Event-sourced ledger", concepts: "Event sourcing, append-only storage, projections", criteria: "Rebuild simulated balances and verify replay consistency.", discipline: "System Design", difficulty: "Advanced", phase: "Q4", priority: "Standard", status: "Not started", start: "2027-11-12", deadline: "2027-11-18", targetHours: 13 },
  { week: 47, project: "UL-47 · Spatial", build: "Proximity search simulator", concepts: "Quadtrees, spatial indexing, nearest neighbors", criteria: "Compare synthetic point queries with brute force.", discipline: "DSA", difficulty: "Advanced", phase: "Q4", priority: "Standard", status: "Not started", start: "2027-11-19", deadline: "2027-11-25", targetHours: 13 },
  { week: 48, project: "UL-48 · AuditChain", build: "Tamper-evident audit log", concepts: "Hashing, integrity verification, checkpoints", criteria: "Detect modified records using an independent checkpoint.", discipline: "Cybersecurity / AppSec", difficulty: "Advanced", phase: "Q4", priority: "Standard", status: "Not started", start: "2027-11-26", deadline: "2027-12-02", targetHours: 13 },
  { week: 49, project: "UL-49 · PatchAgent", build: "AI patch proposal and testing agent", concepts: "Agent loops, code generation, sandboxing, approval", criteria: "Use disposable fixture repo, isolated tests, bounded retries and human review.", discipline: "AI-driven Development", difficulty: "Advanced", phase: "Q4", priority: "Flagship", status: "Not started", start: "2027-12-03", deadline: "2027-12-09", targetHours: 13 },
  { week: 50, project: "UL-50 · FrameWorker", build: "Video thumbnail tool", concepts: "Web Workers, binary data, concurrent processing", criteria: "Extract local thumbnails and compare worker UI responsiveness.", discipline: "Development", difficulty: "Advanced", phase: "Q4", priority: "Standard", status: "Not started", start: "2027-12-10", deadline: "2027-12-16", targetHours: 13 },
  { week: 51, project: "UL-51 · FaultLine", build: "Reliability lab", concepts: "Circuit breakers, backoff, timeouts, fault injection", criteria: "Compare recovery with and without resilience policies.", discipline: "System Design", difficulty: "Advanced", phase: "Q4", priority: "Flagship", status: "Not started", start: "2027-12-17", deadline: "2027-12-23", targetHours: 13 },
  { week: 52, project: "UL-52 · Ultron Sentinel", build: "Incident investigation dashboard", concepts: "Root-cause hypotheses, observability, evidence grounding", criteria: "Analyze three synthetic log incidents with cited evidence and uncertainty.", discipline: "AI-driven Development", difficulty: "Advanced", phase: "Q4", priority: "Standard", status: "Not started", start: "2027-12-24", deadline: "2027-12-30", targetHours: 13 },
];
/** Snapshot in the full mission shape (notes empty, 0 progress today). */
export const ULTRON_SNAPSHOT: UltronMission[] = ULTRON_RAW.map(
  ({ concepts, criteria, ...rest }) => ({
    ...rest,
    coreConcepts: concepts,
    acceptanceCriteria: criteria,
    learningNotes: "",
    reviewNotes: "",
    actualHours: 0,
    progress: 0,
  }),
);

/* --- Notion REST mapping --- */

export type RichTextSeg = {
  plain_text?: string;
  href?: string | null;
  annotations?: {
    bold?: boolean;
    italic?: boolean;
    code?: boolean;
    strikethrough?: boolean;
    underline?: boolean;
  };
};
type RichText = RichTextSeg[];
type NotionProp =
  | { type: "title"; title: RichText }
  | { type: "rich_text"; rich_text: RichText }
  | { type: "number"; number: number | null }
  | { type: "select"; select: { name: string } | null }
  | { type: "status"; status: { name: string } | null }
  | { type: "date"; date: { start: string } | null }
  | { type: "url"; url: string | null };

function textOf(prop: NotionProp | undefined): string {
  if (!prop) return "";
  if (prop.type === "title") return prop.title.map((t) => t.plain_text ?? "").join("");
  if (prop.type === "rich_text") return prop.rich_text.map((t) => t.plain_text ?? "").join("");
  return "";
}

function nameOf(prop: NotionProp | undefined): string {
  if (!prop) return "";
  if (prop.type === "select") return prop.select?.name ?? "";
  if (prop.type === "status") return prop.status?.name ?? "";
  return "";
}

function numberOf(prop: NotionProp | undefined): number {
  return prop?.type === "number" ? (prop.number ?? 0) : 0;
}

function mapPage(page: { id?: string; properties: Record<string, NotionProp> }): UltronMission | null {
  const p = page.properties;
  const week = p.Week?.type === "number" ? p.Week.number : null;
  const project = textOf(p.Project);
  if (week == null || !project) return null;
  return {
    id: page.id,
    week,
    project,
    build: textOf(p.Build),
    coreConcepts: textOf(p["Core concepts"]),
    acceptanceCriteria: textOf(p["MVP acceptance criteria"]),
    discipline: nameOf(p.Discipline),
    difficulty: nameOf(p.Difficulty),
    phase: nameOf(p.Phase),
    priority: nameOf(p.Priority),
    status: nameOf(p.Status),
    start: p.Start?.type === "date" ? (p.Start.date?.start ?? "") : "",
    deadline: p.Deadline?.type === "date" ? (p.Deadline.date?.start ?? "") : "",
    targetHours: numberOf(p["Target hours"]),
    actualHours: numberOf(p["Actual hours"]),
    progress: numberOf(p.Progress),
    learningNotes: textOf(p["Learning notes"]),
    reviewNotes: textOf(p["Review notes"]),
    githubUrl: p["GitHub URL"]?.type === "url" ? (p["GitHub URL"].url ?? undefined) : undefined,
    demoUrl: p["Demo URL"]?.type === "url" ? (p["Demo URL"].url ?? undefined) : undefined,
    caseStudyUrl:
      p["Case study URL"]?.type === "url" ? (p["Case study URL"].url ?? undefined) : undefined,
  };
}

function notionFetch(path: string, token: string, init?: RequestInit): Promise<Response> {
  return fetch(`https://api.notion.com/v1${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": "2022-06-22",
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    next: { revalidate: 3600 },
  });
}

/**
 * All missions sorted by week. Live Notion data when NOTION_TOKEN is set;
 * the snapshot otherwise or on any API error (page must never break).
 */
export async function getUltronMissions(): Promise<UltronMission[]> {
  const token = process.env.NOTION_TOKEN;
  if (!token) return ULTRON_SNAPSHOT;

  try {
    const res = await notionFetch(`/databases/${DATABASE_ID}/query`, token, {
      method: "POST",
      body: JSON.stringify({
        page_size: 100,
        sorts: [{ property: "Week", direction: "ascending" }],
      }),
    });
    if (!res.ok) return ULTRON_SNAPSHOT;

    const data = (await res.json()) as {
      results?: Array<{ id?: string; properties: Record<string, NotionProp> }>;
    };
    const missions = (data.results ?? [])
      .map(mapPage)
      .filter((m): m is UltronMission => m != null);
    return missions.length > 0 ? missions : ULTRON_SNAPSHOT;
  } catch {
    return ULTRON_SNAPSHOT;
  }
}

/** One mission by its route slug (live list first, snapshot inside it). */
export async function getUltronMission(slug: string): Promise<UltronMission | undefined> {
  const missions = await getUltronMissions();
  return missions.find((m) => missionSlug(m) === slug);
}

/* --- Mission page bodies (Blocks API) --- */

export type NotionBlock = {
  id: string;
  type: string;
  has_children?: boolean;
  [key: string]: unknown;
};

/**
 * Child blocks of a mission page, or null when unavailable (no token /
 * snapshot fallback / API failure) — the detail page then renders the
 * generic template from the mission's fields instead.
 */
export async function getMissionBlocks(pageId: string | undefined): Promise<NotionBlock[] | null> {
  const token = process.env.NOTION_TOKEN;
  if (!token || !pageId) return null;

  try {
    const blocks: NotionBlock[] = [];
    let cursor: string | undefined;
    for (let page = 0; page < 3; page++) {
      const qs = new URLSearchParams({ page_size: "100" });
      if (cursor) qs.set("start_cursor", cursor);
      const res = await notionFetch(`/blocks/${pageId}/children?${qs}`, token);
      if (!res.ok) return null;
      const data = (await res.json()) as {
        results?: NotionBlock[];
        has_more?: boolean;
        next_cursor?: string | null;
      };
      blocks.push(...(data.results ?? []));
      if (!data.has_more || !data.next_cursor) break;
      cursor = data.next_cursor;
    }
    return blocks;
  } catch {
    return null;
  }
}
