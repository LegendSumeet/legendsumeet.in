import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { BiArrowBack, BiArrowToRight, BiChevronDown, BiLinkExternal } from "react-icons/bi";
import { CustomPortableText } from "@/app/components/shared/CustomPortableText";
import CodeBlock from "@/app/components/shared/CodeBlock";
import MermaidDiagram from "@/app/components/shared/MermaidDiagram";
import JsonLd from "@/app/components/shared/JsonLd";
import { sanityFetch } from "@/lib/sanity.client";
import { singleCaseStudyQuery } from "@/lib/sanity.query";
import { buildMetadata, pageTitle, truncateText } from "@/lib/seo";
import { breadcrumbSchema, schemaGraph, workSchema } from "@/lib/schema";
import { formatDate } from "@/app/utils/date";
import type { WorkType } from "@/types";

type Props = { params: Promise<{ work: string }> };

async function getWork(slug: string) {
  return sanityFetch<WorkType | null>({
    query: singleCaseStudyQuery,
    tags: ["caseStudy"],
    qParams: { slug },
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { work: slug } = await params;
  const item = await getWork(slug);
  if (!item) notFound();
  const summary = answerSummary(item);

  return buildMetadata({
    title: pageTitle(item.organization ? `${item.title} at ${item.organization}` : item.title),
    description: truncateText(summary, 160),
    path: `/work/${slug}`,
    type: "article",
    modifiedTime: item._updatedAt,
    keywords: item.stack,
    tags: item.stack,
  });
}

function answerSummary(item: WorkType) {
  const category = item.category.toLowerCase();
  const organization = item.organization ? ` at ${item.organization}` : "";
  const summary = item.summary.trim().replace(/[.!?]+$/, "");
  const role = item.role ? ` His role was ${item.role}.` : "";

  return `${item.title} is a ${category} case study by Sumeet Vishwakarma${organization}. ${summary}.${role}`;
}

function splitParagraphs(value: string) {
  return value
    .trim()
    .split(/\n\s*\n+/)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);
}

function isRepeatedContributionHeading(block: unknown) {
  if (!block || typeof block !== "object") return false;
  const value = block as { _type?: unknown; children?: unknown };
  if (value._type !== "block" || !Array.isArray(value.children)) return false;

  const text = value.children
    .map((child: unknown) => {
      if (!child || typeof child !== "object") return "";
      const span = child as { text?: unknown };
      return typeof span.text === "string" ? span.text : "";
    })
    .join("")
    .trim();

  return text === "What I built";
}

function getPortableTextBlockText(block: unknown) {
  if (!block || typeof block !== "object") return "";
  const value = block as { children?: unknown };
  if (!Array.isArray(value.children)) return "";

  return value.children
    .map((child: unknown) => {
      if (!child || typeof child !== "object") return "";
      const span = child as { text?: unknown };
      return typeof span.text === "string" ? span.text : "";
    })
    .join("")
    .trim();
}

function labelDiagrams(blocks: WorkType["contribution"]) {
  let currentHeading = "System diagram";

  return blocks.map((block) => {
    const value = block as unknown as {
      _type?: string;
      style?: string;
      language?: string;
    };

    if (value._type === "block" && value.style && /^h[2-4]$/.test(value.style)) {
      currentHeading = getPortableTextBlockText(block) || currentHeading;
      return block;
    }

    if (value._type === "code" && value.language === "mermaid") {
      return { ...block, diagramTitle: currentHeading };
    }

    return block;
  });
}

const caseStudyPortableText: PortableTextComponents = {
  ...CustomPortableText,
  types: {
    ...CustomPortableText.types,
    code: ({ value }) => {
      const snippet = value as {
        code?: string;
        language?: string;
        filename?: string;
        diagramTitle?: string;
      };
      if (snippet.language === "mermaid" && snippet.code) {
        return <MermaidDiagram code={snippet.code} title={snippet.diagramTitle} />;
      }
      const label = "Code sample";

      return (
        <details className="group my-6 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/60">
          <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-zinc-700 marker:hidden dark:text-zinc-200">
            <span>{label}</span>
            <span className="inline-flex items-center gap-2 text-xs font-normal text-zinc-500">
              {snippet.filename || snippet.language || "Source"}
              <BiChevronDown aria-hidden="true" className="text-base transition-transform group-open:rotate-180" />
            </span>
          </summary>
          <div className="border-t border-zinc-200 px-4 dark:border-zinc-800">
            <CodeBlock value={snippet} />
          </div>
        </details>
      );
    },
  },
};

export default async function WorkDetail({ params }: Props) {
  const { work: slug } = await params;
  const item = await getWork(slug);
  if (!item) notFound();

  const stack = item.stack ?? [];
  const outcomes = item.outcomes ?? [];
  const architectureFlow = item.architectureFlow ?? [];
  const summary = answerSummary(item);
  const contribution = labelDiagrams(
    item.contribution.filter((block) => !isRepeatedContributionHeading(block)),
  );
  const sections = [
    ...(architectureFlow.length
      ? [{ href: "#architecture-flow-heading", label: "System design" }]
      : []),
    ...(item.challenge ? [{ href: "#challenge-heading", label: "The challenge" }] : []),
    ...(item.contribution?.length
      ? [{ href: "#contribution-heading", label: "What I built" }]
      : []),
    ...(outcomes.length ? [{ href: "#outcomes-heading", label: "Outcomes" }] : []),
    ...(item.codeSnippets?.length
      ? [{ href: "#code-samples-heading", label: "Code samples" }]
      : []),
  ];

  return (
    <main className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12 lg:px-12">
      <JsonLd
        data={schemaGraph(
          workSchema({
            title: item.title,
            slug,
            category: item.category,
            organization: item.organization,
            organizationUrl: item.companyUrl,
            summary,
            stack,
            image: item.coverImage?.image,
            createdAt: item._createdAt,
            modifiedAt: item._updatedAt,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: item.title, path: `/work/${slug}` },
          ]),
        )}
      />

      <article>
        <header className="mx-auto max-w-5xl">
          <Link
            href="/work"
            className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-secondary-color dark:text-zinc-400"
          >
            <BiArrowBack aria-hidden="true" /> All case studies
          </Link>

          <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-color sm:text-sm">
            <span>{item.category}</span>
            {item.organization ? <span aria-hidden="true">·</span> : null}
            {item.organization ? <span>{item.organization}</span> : null}
            {item.location ? <span aria-hidden="true">·</span> : null}
            {item.location ? <span>{item.location}</span> : null}
          </div>

          <h1 className="max-w-4xl font-incognito text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {item.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-300 sm:text-xl">
            {summary}
          </p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {item.role ? (
              <div className="rounded-xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-primary-bg/50">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.13em] text-zinc-500">Role</dt>
                <dd className="mt-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-100">{item.role}</dd>
              </div>
            ) : null}
            {item.startDate || item.endDate ? (
              <div className="rounded-xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-primary-bg/50">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.13em] text-zinc-500">Timeline</dt>
                <dd className="mt-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-100">
                  {item.startDate ? <time dateTime={item.startDate}>{formatDate(item.startDate)}</time> : null}
                  {item.startDate && item.endDate ? " – " : null}
                  {item.endDate ? (
                    <time dateTime={item.endDate}>{formatDate(item.endDate)}</time>
                  ) : item.startDate ? (
                    <span>Present</span>
                  ) : null}
                </dd>
              </div>
            ) : null}
            {item.location ? (
              <div className="rounded-xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-primary-bg/50">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.13em] text-zinc-500">Location</dt>
                <dd className="mt-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-100">{item.location}</dd>
              </div>
            ) : null}
            {item.organization ? (
              <div className="rounded-xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-primary-bg/50">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.13em] text-zinc-500">Organization</dt>
                <dd className="mt-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-100">{item.organization}</dd>
              </div>
            ) : null}
          </dl>
        </header>

        {item.coverImage?.image ? (
          <figure className="mx-auto mt-10 max-w-6xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 sm:rounded-3xl">
              <Image
                src={item.coverImage.image}
                alt={item.coverImage.alt || `${item.title} cover image`}
                fill
                priority
                sizes="(min-width: 1280px) 1152px, 100vw"
                className="object-cover"
                placeholder={item.coverImage.lqip ? "blur" : "empty"}
                blurDataURL={item.coverImage.lqip || undefined}
              />
            </div>
          </figure>
        ) : null}

        {architectureFlow.length ? (
          <section
            aria-labelledby="architecture-flow-heading"
            className="mx-auto mt-14 max-w-6xl"
          >
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-color">System workflow</p>
                <h2 id="architecture-flow-heading" className="font-incognito text-2xl font-semibold tracking-tight sm:text-3xl">
                  From input to result
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                Follow the work in order, from the first document to the final review result.
              </p>
            </div>

            <div className="relative">
              <span aria-hidden="true" className="absolute bottom-8 left-[1.35rem] top-8 w-px bg-emerald-500/30 sm:left-[1.55rem]" />
              <ol className="space-y-3">
                {architectureFlow.map((step, index) => (
                  <li key={`${step.title}-${index}`} className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-3 sm:grid-cols-[3.15rem_minmax(0,1fr)] sm:gap-4">
                    <span className="relative z-10 mt-4 grid h-11 w-11 place-items-center rounded-full border border-emerald-500/30 bg-white font-incognito text-sm font-semibold text-secondary-color dark:bg-zinc-950 sm:mt-5 sm:h-12 sm:w-12">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="rounded-2xl border border-zinc-200 bg-white/70 p-4 dark:border-zinc-800 dark:bg-primary-bg/45 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {step.kind ? (
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-secondary-color">{step.kind}</span>
                        ) : null}
                        {index === 0 ? (
                          <span className="text-xs text-zinc-500 dark:text-zinc-400">Workflow starts</span>
                        ) : index === architectureFlow.length - 1 ? (
                          <span className="text-xs text-zinc-500 dark:text-zinc-400">Workflow result</span>
                        ) : null}
                      </div>
                      <h3 className="mt-1 font-incognito text-lg font-semibold leading-snug tracking-tight sm:text-xl">{step.title}</h3>
                      {step.description ? (
                        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{step.description}</p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        <div className="mx-auto mt-14 grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12">
          <aside className="order-first h-fit rounded-2xl border border-zinc-200 bg-white/70 p-5 dark:border-zinc-800 dark:bg-primary-bg/50 lg:order-last lg:sticky lg:top-24">
            <nav aria-label="On this page">
              <h2 className="font-incognito text-lg font-semibold">On this page</h2>
              <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                {sections.map((section) => (
                  <li key={section.href}>
                    <a
                      href={section.href}
                      className="inline-flex min-h-9 items-center rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-600 transition-colors hover:border-emerald-500/40 hover:text-secondary-color dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-emerald-500/40 lg:w-full lg:border-transparent lg:px-2"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {stack.length ? (
              <section id="technology-heading" aria-labelledby="technology-title" className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                <h2 id="technology-title" className="font-incognito text-lg font-semibold">Technology</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {stack.map((technology) => (
                    <li key={technology} className="rounded-md border border-zinc-200 px-2.5 py-1.5 text-xs text-zinc-600 dark:border-zinc-700 dark:text-zinc-300">
                      {technology}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {(item.companyUrl && item.organization) || item.projectUrl ? (
              <a
                href={item.companyUrl || item.projectUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-5 inline-flex items-center gap-2 text-sm text-zinc-600 underline underline-offset-4 transition-colors hover:text-secondary-color dark:text-zinc-300"
              >
                {item.organization || "Open product"}
                <BiLinkExternal aria-hidden="true" />
              </a>
            ) : null}
          </aside>

          <div className="order-last min-w-0 space-y-14 lg:order-first">
            {item.challenge ? (
              <section aria-labelledby="challenge-heading" className="scroll-mt-24">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-color">The challenge</p>
                <h2 id="challenge-heading" className="font-incognito text-2xl font-semibold tracking-tight sm:text-3xl">What needed to be solved</h2>
                <div className="mt-4 max-w-prose space-y-4 text-base leading-8 text-zinc-600 dark:text-zinc-300">
                  {splitParagraphs(item.challenge).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ) : null}

            {item.contribution?.length ? (
              <section aria-labelledby="contribution-heading" className="scroll-mt-24">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-color">My contribution</p>
                <h2 id="contribution-heading" className="font-incognito text-2xl font-semibold tracking-tight sm:text-3xl">What I built</h2>
                <div className="mt-5 max-w-prose text-base leading-8 text-zinc-600 dark:text-zinc-300">
                  <PortableText value={contribution} components={caseStudyPortableText} />
                </div>
              </section>
            ) : null}

            {outcomes.length ? (
              <section aria-labelledby="outcomes-heading" className="scroll-mt-24">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-color">Results</p>
                <h2 id="outcomes-heading" className="font-incognito text-2xl font-semibold tracking-tight sm:text-3xl">Outcomes</h2>
                <ul className="mt-5 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white/65 px-5 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-primary-bg/40 sm:px-6">
                  {outcomes.map((outcome, index) => (
                    <li key={`${index}-${outcome}`} className="flex gap-4 py-4 text-sm leading-6 text-zinc-600 dark:text-zinc-300 sm:text-base">
                      <span className="mt-0.5 font-incognito text-sm font-semibold text-secondary-color">{String(index + 1).padStart(2, "0")}</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>

        {item.codeSnippets?.length ? (
          <section
            aria-labelledby="code-samples-heading"
            className="mx-auto mt-16 max-w-6xl scroll-mt-24"
          >
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-color">Implementation</p>
                <h2 id="code-samples-heading" className="font-incognito text-2xl font-semibold tracking-tight sm:text-3xl">Selected code</h2>
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {item.codeSnippets.length} implementation {item.codeSnippets.length === 1 ? "excerpt" : "excerpts"}
              </p>
            </div>
            <div className="grid gap-3 lg:grid-cols-2">
              {item.codeSnippets.map((snippet, index) => (
                <details
                  key={`${snippet.title}-${index}`}
                  className="group rounded-2xl border border-zinc-200 bg-white/65 open:bg-white dark:border-zinc-800 dark:bg-primary-bg/40 dark:open:bg-zinc-950/60"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 marker:hidden sm:px-5">
                    <span className="min-w-0">
                      <span className="block font-incognito text-base font-semibold leading-snug tracking-tight group-hover:text-secondary-color sm:text-lg">
                        {snippet.title}
                      </span>
                      {snippet.filename ? (
                        <span className="mt-1 block truncate text-xs text-zinc-500">{snippet.filename}</span>
                      ) : null}
                    </span>
                    <span className="shrink-0 rounded-md bg-zinc-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
                      {snippet.language}
                    </span>
                    <BiChevronDown aria-hidden="true" className="shrink-0 text-lg text-zinc-500 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="border-t border-zinc-200 px-4 pb-2 dark:border-zinc-800 sm:px-5">
                    {snippet.context ? (
                      <p className="mt-4 max-w-3xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                        {snippet.context}
                      </p>
                    ) : null}
                    <CodeBlock
                      value={{
                        code: snippet.code,
                        language: snippet.language,
                        filename: snippet.filename,
                      }}
                    />
                  </div>
                </details>
              ))}
            </div>
          </section>
        ) : null}
      </article>

      <nav
        aria-label="Related pages"
        className="mx-auto mt-16 flex max-w-6xl flex-col gap-4 rounded-2xl border border-zinc-200 bg-white/60 p-5 dark:border-zinc-800 dark:bg-primary-bg/40 sm:flex-row sm:items-center sm:justify-between sm:p-7"
      >
        <div>
          <p className="font-incognito text-lg font-semibold">Explore more work</p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">See other case studies or get in touch about a similar problem.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/work" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-secondary-color dark:border-zinc-700 dark:text-zinc-200">
            All case studies
          </Link>
          <Link href="/blog" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-secondary-color dark:border-zinc-700 dark:text-zinc-200">
            AI engineering writing
          </Link>
          <Link href="/about" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-secondary-color dark:border-zinc-700 dark:text-zinc-200">
            About Sumeet
          </Link>
          <Link href="/contact" className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-emerald-400">
            Contact Sumeet <BiArrowToRight aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </main>
  );
}
