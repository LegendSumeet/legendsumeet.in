import Image from "next/image";
import Link from "next/link";
import { BiArrowToRight, BiBriefcase } from "react-icons/bi";
import JsonLd from "@/app/components/shared/JsonLd";
import EmptyState from "@/app/components/shared/EmptyState";
import { Slide } from "@/app/animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import { caseStudiesQuery } from "@/lib/sanity.query";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, collectionPageSchema, schemaGraph } from "@/lib/schema";
import type { WorkType } from "@/types";

export const metadata = buildMetadata({
  title: "AI Engineering Case Studies | Sumeet Vishwakarma",
  description:
    "Explore Sumeet Vishwakarma's engineering case studies from Reaasi and Phablo AI, spanning product systems, regulatory AI, architecture, and implementation.",
  path: "/work",
});

function formatPeriod(start?: string, end?: string) {
  const format = (value: string) =>
    new Date(`${value}T12:00:00Z`).toLocaleDateString("en", {
      year: "numeric",
      month: "short",
      timeZone: "UTC",
    });

  if (!start) return end ? format(end) : "";
  return `${format(start)} – ${end ? format(end) : "Present"}`;
}

function CaseCover({ item, sizes }: { item: WorkType; sizes: string }) {
  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-zinc-100 dark:bg-zinc-900 lg:aspect-auto lg:min-h-[13rem]">
      {item.coverImage?.image ? (
        <Image
          src={item.coverImage.image}
          alt={item.coverImage.alt || `${item.title} case study cover`}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          placeholder={item.coverImage.lqip ? "blur" : "empty"}
          blurDataURL={item.coverImage.lqip || undefined}
        />
      ) : (
        <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-br from-zinc-200 via-zinc-100 to-emerald-100 p-5 dark:from-zinc-800 dark:via-zinc-900 dark:to-emerald-950 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-secondary-color">
              {item.category}
            </p>
            <p className="mt-2 max-w-md font-incognito text-xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
              {item.title}
            </p>
          </div>
          <BiBriefcase aria-hidden="true" className="text-3xl text-zinc-500/70 dark:text-zinc-400/70" />
        </div>
      )}
    </div>
  );
}

function CaseStudyRow({
  item,
  index,
  total,
}: {
  item: WorkType;
  index: number;
  total: number;
}) {
  const period = formatPeriod(item.startDate, item.endDate);
  const details = [item.organization, item.role, period].filter(Boolean);

  return (
    <Slide delay={0.07 + (index % 3) * 0.035}>
      <Link
        href={`/work/${item.slug}`}
        className="group grid overflow-hidden rounded-2xl border border-zinc-200 bg-white/70 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-primary-bg/45 dark:hover:border-zinc-600 lg:grid-cols-[15rem_minmax(0,1fr)]"
      >
        <CaseCover item={item} sizes="(min-width: 1024px) 15rem, 100vw" />

        <div className="flex min-w-0 flex-col p-5 sm:p-6 lg:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-color">
              {item.category}
            </span>
            <span className="font-incognito text-xs font-semibold tracking-[0.12em] text-zinc-400">
              {String(index + 1).padStart(2, "0")} <span aria-hidden="true">/</span> {String(total).padStart(2, "0")}
            </span>
          </div>

          <h2 className="mt-3 font-incognito text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-secondary-color sm:text-2xl lg:text-3xl">
            {item.title}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-600 dark:text-zinc-400 sm:text-base sm:leading-7">
            {item.summary}
          </p>

          <div className="mt-5 flex flex-col gap-4 border-t border-zinc-200 pt-4 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
            {details.length ? (
              <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                {details.map((detail, detailIndex) => (
                  <li key={`${detail}-${detailIndex}`} className="inline-flex items-center gap-3">
                    {detailIndex ? <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span> : null}
                    {detail}
                  </li>
                ))}
              </ul>
            ) : <span />}
            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors group-hover:border-emerald-500/40 group-hover:text-secondary-color dark:border-zinc-700 dark:text-zinc-200">
              Read case study <BiArrowToRight aria-hidden="true" className="text-base" />
            </span>
          </div>
        </div>
      </Link>
    </Slide>
  );
}

export default async function WorkIndex() {
  const workItems: WorkType[] = await sanityFetch({
    query: caseStudiesQuery,
    tags: ["caseStudy"],
  });
  const areaCount = new Set(workItems.map((item) => item.category)).size;

  return (
    <main className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12 lg:px-12">
      <JsonLd
        data={schemaGraph(
          collectionPageSchema({
            path: "/work",
            name: "Case studies by Sumeet Vishwakarma",
            description:
              "Products, company work, systems, and technical case studies by Sumeet Vishwakarma.",
            items: workItems.map((item) => ({
              name: item.title,
              path: `/work/${item.slug}`,
            })),
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]),
        )}
      />

      <header className="relative mb-10 overflow-hidden rounded-3xl border border-zinc-200 bg-white/55 px-6 py-8 dark:border-zinc-800 dark:bg-zinc-950/35 sm:mb-12 sm:px-10 sm:py-10 lg:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="relative grid gap-7 lg:grid-cols-[minmax(0,1fr)_14rem] lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-secondary-color">
              <BiBriefcase aria-hidden="true" /> Work archive
            </p>
            <h1 className="font-incognito text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Case studies, from problem to production.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:text-lg sm:leading-8">
              A complete collection of the products and systems I&apos;ve helped build, with the decisions and implementation behind each one.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-zinc-200 pt-5 dark:border-zinc-800 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            <div>
              <p className="font-incognito text-3xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
                {String(workItems.length).padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-zinc-500">Published studies</p>
            </div>
            <div>
              <p className="font-incognito text-3xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
                {String(areaCount).padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-zinc-500">Work areas</p>
            </div>
          </div>
        </div>
      </header>

      {workItems.length ? (
        <section aria-labelledby="all-case-studies-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-zinc-800">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-color">Browse the work</p>
              <h2 id="all-case-studies-heading" className="font-incognito text-xl font-semibold tracking-tight sm:text-2xl">
                All case studies
              </h2>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Newest first</p>
          </div>

          <ol className="grid gap-4">
            {workItems.map((item, index) => (
              <li key={item._id}>
                <CaseStudyRow item={item} index={index} total={workItems.length} />
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <EmptyState
          icon={<BiBriefcase aria-hidden="true" />}
          title="Case studies are being documented"
          message="Add and publish case studies in Sanity to share the products, systems, and engineering work behind each project."
        />
      )}

      <nav
        aria-label="Related pages"
        className="mt-14 flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white/55 p-5 dark:border-zinc-800 dark:bg-primary-bg/40 sm:flex-row sm:items-center sm:justify-between sm:p-7"
      >
        <div>
          <p className="font-incognito text-lg font-semibold">Have a similar problem to solve?</p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">I&apos;m happy to talk through the work and the decisions behind it.</p>
        </div>
        <Link
          href="/contact"
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-emerald-400"
        >
          Get in touch <BiArrowToRight aria-hidden="true" className="text-lg" />
        </Link>
      </nav>
    </main>
  );
}
