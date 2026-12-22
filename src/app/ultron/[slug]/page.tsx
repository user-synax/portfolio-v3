import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { Reveal, RevealLine } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import { pageAlternates } from "@/lib/metadata";
import {
  getMissionBlocks,
  getUltronMissions,
  missionSlug,
  STATUS_DOT,
  shortDate,
  type NotionBlock,
  type RichTextSeg,
  type UltronMission,
} from "@/lib/ultron";
import { cn } from "@/lib/utils";

/**
 * One mission's detail page. Body comes from the Notion page's blocks
 * (weekly template) when the API token is configured; otherwise the
 * generic template is rendered from the mission's fields — same sections,
 * same checklist, filled from the snapshot.
 */

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const mission = await getUltronMissionSafe(slug);
  if (!mission) return {};

  const url = `https://synax.me/ultron/${slug}`;
  const description = `${mission.project} — ${mission.build} (${mission.discipline}, ${mission.difficulty}). Week ${mission.week} of Ultron 2027: 52 micro-projects in 52 weeks.`;

  return {
    title: mission.project,
    description,
    alternates: pageAlternates(url),
    openGraph: {
      title: `${mission.project} — Ultron 2027 — Ayush`,
      description,
      url,
      siteName: "synax.me",
      type: "article",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Ayush — Full-stack developer building and securing web apps",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${mission.project} — Ultron 2027 — Ayush`,
      description,
      images: ["/og-image.png"],
    },
  };
}

async function getUltronMissionSafe(slug: string): Promise<UltronMission | undefined> {
  const missions = await getUltronMissions();
  return missions.find((m) => missionSlug(m) === slug);
}

/* --- Notion block rendering (subset used by the mission template) --- */

function richOf(block: NotionBlock): RichTextSeg[] {
  const payload = block[block.type] as { rich_text?: RichTextSeg[] } | undefined;
  return payload?.rich_text ?? [];
}

function RichText({ segments }: { segments: RichTextSeg[] }) {
  return (
    <>
      {segments.map((seg, i) => {
        const a = seg.annotations ?? {};
        let node: React.ReactNode = seg.plain_text ?? "";
        if (a.code) node = <code>{node}</code>;
        if (a.bold) node = <strong>{node}</strong>;
        if (a.italic) node = <em>{node}</em>;
        if (a.strikethrough) node = <s>{node}</s>;
        if (a.underline) node = <u>{node}</u>;
        if (seg.href) {
          node = (
            <a href={seg.href} target="_blank" rel="noreferrer">
              {node}
            </a>
          );
        }
        return <span key={i}>{node}</span>;
      })}
    </>
  );
}

function TodoRow({ block }: { block: NotionBlock }) {
  const payload = block[block.type] as { checked?: boolean } | undefined;
  return (
    <p>
      <span
        aria-hidden="true"
        className={cn(
          "mr-2.5 inline-block size-3.5 translate-y-[2px] border border-border align-baseline",
          payload?.checked ? "bg-accent" : "bg-transparent",
        )}
      />
      {payload?.checked && <span className="sr-only">(done) </span>}
      <RichText segments={richOf(block)} />
    </p>
  );
}

function BlocksBody({ blocks }: { blocks: NotionBlock[] }) {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  while (i < blocks.length) {
    const block = blocks[i];
    const type = block.type;

    if (type === "bulleted_list_item" || type === "numbered_list_item") {
      const items: NotionBlock[] = [];
      while (i < blocks.length && blocks[i].type === type) {
        items.push(blocks[i]);
        i++;
      }
      const List = type === "bulleted_list_item" ? "ul" : "ol";
      nodes.push(
        <List key={items[0].id}>
          {items.map((item) => (
            <li key={item.id}>
              <RichText segments={richOf(item)} />
            </li>
          ))}
        </List>,
      );
      continue;
    }

    i++;
    switch (type) {
      case "heading_1":
        nodes.push(
          <h2 key={block.id}>
            <RichText segments={richOf(block)} />
          </h2>,
        );
        break;
      case "heading_2":
        nodes.push(
          <h2 key={block.id}>
            <RichText segments={richOf(block)} />
          </h2>,
        );
        break;
      case "heading_3":
        nodes.push(
          <h3 key={block.id}>
            <RichText segments={richOf(block)} />
          </h3>,
        );
        break;
      case "paragraph":
        nodes.push(
          <p key={block.id}>
            <RichText segments={richOf(block)} />
          </p>,
        );
        break;
      case "to_do":
        nodes.push(<TodoRow key={block.id} block={block} />);
        break;
      case "quote":
      case "callout":
        nodes.push(
          <blockquote key={block.id}>
            <RichText segments={richOf(block)} />
          </blockquote>,
        );
        break;
      case "divider":
        nodes.push(<hr key={block.id} />);
        break;
      default:
        break; // unsupported block types are skipped, not rendered broken
    }
  }
  return <div className="mdx-prose mt-10">{nodes}</div>;
}

/* --- Snapshot fallback: the generic weekly template from fields --- */

const SEVEN_DAY_PLAN = [
  "Day 1 — Research and architecture (2h)",
  "Day 2 — Core implementation (2h)",
  "Day 3 — Complete MVP and edge cases (2h)",
  "Day 4 — Interface and integration (2h)",
  "Day 5 — Tests and security review (2h)",
  "Day 6 — Benchmark and documentation (2h)",
  "Day 7 — Release and retrospective (1h)",
];

const DEFINITION_OF_DONE = [
  "Working MVP and automated tests",
  "Reproducible README",
  "Architecture or algorithm explanation",
  "Complexity analysis or benchmarks where relevant",
  "Security and failure-case review",
  "GitHub and demo or recorded walkthrough",
  "Learning notes and trade-offs",
];

function TemplateBody({ mission }: { mission: UltronMission }) {
  return (
    <div className="mdx-prose mt-10">
      <h2>Mission objective</h2>
      <p>{mission.build}</p>
      {mission.coreConcepts && (
        <p>
          <strong>Core concepts:</strong> {mission.coreConcepts}.
        </p>
      )}
      <h2>Acceptance criteria</h2>
      <p>{mission.acceptanceCriteria}</p>
      <h2>Seven-day execution</h2>
      {SEVEN_DAY_PLAN.map((day) => (
        <p key={day}>
          <span
            aria-hidden="true"
            className="mr-2.5 inline-block size-3.5 translate-y-[2px] border border-border bg-transparent align-baseline"
          />
          {day}
        </p>
      ))}
      <h2>Definition of done</h2>
      {DEFINITION_OF_DONE.map((item) => (
        <p key={item}>
          <span
            aria-hidden="true"
            className="mr-2.5 inline-block size-3.5 translate-y-[2px] border border-border bg-transparent align-baseline"
          />
          {item}
        </p>
      ))}
      {mission.learningNotes && (
        <>
          <h2>Learning notes</h2>
          <p>{mission.learningNotes}</p>
        </>
      )}
      {mission.reviewNotes && (
        <>
          <h2>Review notes</h2>
          <p>{mission.reviewNotes}</p>
        </>
      )}
    </div>
  );
}

/* --- Page --- */

export default async function UltronMissionPage({ params }: Params) {
  const { slug } = await params;
  const missions = await getUltronMissions();
  const index = missions.findIndex((m) => missionSlug(m) === slug);
  if (index === -1) notFound();
  const mission = missions[index];
  const prev = missions[index - 1];
  const next = missions[index + 1];

  const blocks = await getMissionBlocks(mission.id);

  const splitAt = mission.project.indexOf(" · ");
  const code = splitAt > 0 ? mission.project.slice(0, splitAt) : "";
  const name = splitAt > 0 ? mission.project.slice(splitAt + 3) : mission.project;
  const range = `${shortDate(mission.start, false)} – ${shortDate(mission.deadline, true)}`;

  const facts: Array<[string, React.ReactNode]> = [
    ["Week", `${mission.week} of 52`],
    ...(range.trim() !== "–" ? [["Dates", range] as [string, React.ReactNode]] : []),
    ["Discipline", mission.discipline],
    ["Difficulty", mission.difficulty],
    ["Priority", mission.priority],
    [
      "Status",
      <span key="status" className="inline-flex items-center gap-1.5">
        <span
          aria-hidden="true"
          className={`size-1.5 rounded-full ${STATUS_DOT[mission.status] ?? "bg-faint"}`}
        />
        {mission.status || "Not started"}
      </span>,
    ],
    [
      "Hours",
      mission.actualHours > 0
        ? `${mission.actualHours} / ${mission.targetHours}h`
        : `${mission.targetHours}h target`,
    ],
    ["Progress", `${mission.progress}%`],
  ];

  const links = [
    { label: "GitHub", href: mission.githubUrl, primary: true },
    { label: "Live demo", href: mission.demoUrl, primary: true },
    { label: "Case study", href: mission.caseStudyUrl, primary: false },
  ].filter((l) => l.href);

  return (
    <article className="mx-auto w-full max-w-[640px] lg:max-w-[720px] px-5 pb-24 pt-12 sm:pt-16">
      <Reveal className="flex flex-col gap-3">
        <RevealLine index={1}>
          <Link
            href="/ultron"
            className="underline-slide inline-flex items-center gap-1.5 text-sm text-accent transition-colors duration-150 hover:text-accent-hover"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All missions
          </Link>
        </RevealLine>
        <RevealLine
          as="p"
          index={2}
          className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent"
        >
          {code}
          {code ? " · " : ""}
          {mission.discipline} · {mission.phase}
        </RevealLine>
        <RevealLine
          as="h1"
          index={3}
          className="font-display text-[1.75rem] font-medium leading-[1.15] tracking-tight"
        >
          {name}
        </RevealLine>
        {mission.build && (
          <RevealLine
            as="p"
            index={4}
            className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-muted-foreground"
          >
            {mission.build}
          </RevealLine>
        )}
      </Reveal>

      {links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2.5">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: link.primary ? "default" : "outline", size: "lg" }),
              )}
            >
              {link.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      )}

      <dl className="mt-8 overflow-hidden rounded-lg border border-border bg-surface">
        {facts.map(([label, value], i) => (
          <div
            key={label}
            className={cn(
              "flex items-baseline justify-between gap-6 px-4 py-3",
              i > 0 && "border-t border-dashed border-border",
            )}
          >
            <dt className="font-mono text-[0.6875rem] tracking-[0.16em] text-faint uppercase">
              {label}
            </dt>
            <dd className="text-right text-[0.8125rem] text-foreground">{value}</dd>
          </div>
        ))}
      </dl>

      {blocks && blocks.length > 0 ? (
        <BlocksBody blocks={blocks} />
      ) : (
        <TemplateBody mission={mission} />
      )}

      <nav
        aria-label="Mission navigation"
        className="mt-14 flex items-center justify-between gap-4 border-t border-border pt-6"
      >
        {prev ? (
          <Link
            href={`/ultron/${missionSlug(prev)}`}
            className="underline-slide inline-flex items-center gap-1.5 text-sm text-accent transition-colors duration-150 hover:text-accent-hover"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {prev.project}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/ultron/${missionSlug(next)}`}
            className="underline-slide inline-flex items-center gap-1.5 text-sm text-accent transition-colors duration-150 hover:text-accent-hover"
          >
            {next.project}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  );
}
