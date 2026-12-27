import Image from "next/image";
import Link from "next/link";
import { BiArrowToRight, BiLinkExternal } from "react-icons/bi";
import { Slide } from "@/app/animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import { featuredCaseStudiesQuery } from "@/lib/sanity.query";
import type { FeaturedCaseStudyType } from "@/types";

function FeaturedIndex({ caseStudy, index }: { caseStudy: FeaturedCaseStudyType; index: number }) {
  return (
    <li>
      <Link
        href={`/work/${caseStudy.slug}`}
        className="group flex items-start gap-3 rounded-xl border border-white/10 px-3 py-3 transition-colors hover:border-white/25 hover:bg-white/5 sm:px-4 sm:py-4"
      >
        <span className="mt-0.5 font-incognito text-sm font-semibold text-secondary-color">
          {String(index + 2).padStart(2, "0")}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.13em] text-emerald-200/80">
            {caseStudy.category}
          </span>
          <span className="mt-1 block font-incognito text-sm font-semibold leading-snug text-white transition-colors group-hover:text-emerald-200 sm:text-base">
            {caseStudy.title}
          </span>
        </span>
        <BiArrowToRight aria-hidden="true" className="mt-1 shrink-0 text-lg text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
      </Link>
    </li>
  );
}

export default async function FeaturedCaseStudies() {
  const caseStudies: FeaturedCaseStudyType[] = await sanityFetch({
    query: featuredCaseStudiesQuery,
    tags: ["caseStudy"],
  });

  if (!caseStudies.length) return null;

  const [leadCaseStudy, ...supportingCaseStudies] = caseStudies;

  return (
    <section aria-labelledby="featured-case-studies-heading" className="mt-20 md:mt-24">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-secondary-color">
            Selected work
          </p>
          <h2
            id="featured-case-studies-heading"
            className="font-incognito text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Case studies, up close.
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            The decisions and systems behind the work.
          </p>
        </div>
        <Link
          href="/work"
          className="inline-flex w-fit items-center gap-2 rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-emerald-500/40 hover:text-secondary-color dark:border-zinc-800 dark:text-zinc-300"
        >
          All case studies <BiArrowToRight aria-hidden="true" className="text-lg" />
        </Link>
      </div>

      <Slide delay={0.12}>
        <article className="group relative isolate overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 shadow-xl shadow-zinc-950/10">
          {leadCaseStudy.coverImage?.image ? (
            <Image
              src={leadCaseStudy.coverImage.image}
              alt={leadCaseStudy.coverImage.alt || `${leadCaseStudy.title} cover image`}
              fill
              sizes="(min-width: 1280px) 1152px, 100vw"
              className="z-0 object-cover transition-transform duration-700 group-hover:scale-[1.015]"
              placeholder={leadCaseStudy.coverImage.lqip ? "blur" : "empty"}
              blurDataURL={leadCaseStudy.coverImage.lqip || undefined}
            />
          ) : null}
          <div aria-hidden="true" className="absolute inset-0 z-10 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-zinc-950/35" />
          <div aria-hidden="true" className="absolute inset-0 z-10 bg-gradient-to-t from-zinc-950/70 via-transparent to-zinc-950/10" />

          <div className="relative z-20 grid min-h-[36rem] gap-8 p-5 sm:min-h-[32rem] sm:p-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-10 lg:p-10">
            <div className="flex max-w-2xl flex-col justify-end py-5 sm:py-8">
              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-zinc-950/50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary-color" />
                  Featured · 01
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.13em] text-emerald-200">
                  {leadCaseStudy.category}
                </span>
              </div>
              <h3 className="font-incognito text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
                {leadCaseStudy.title}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-200 sm:text-base sm:leading-7">
                {leadCaseStudy.summary}
              </p>
              {leadCaseStudy.role ? (
                <p className="mt-4 text-xs text-zinc-300">
                  {leadCaseStudy.organization ? `${leadCaseStudy.organization} · ` : ""}
                  {leadCaseStudy.role}
                </p>
              ) : null}
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/work/${leadCaseStudy.slug}`}
                  className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-secondary-color px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-primary-color"
                >
                  Read this case study <BiArrowToRight aria-hidden="true" className="text-lg" />
                </Link>
                {leadCaseStudy.projectUrl ? (
                  <a
                    href={leadCaseStudy.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg border border-white/25 bg-zinc-950/35 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-zinc-950/60"
                  >
                    Open live product <BiLinkExternal aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>

            {supportingCaseStudies.length ? (
              <nav aria-label="More featured case studies" className="rounded-2xl border border-white/15 bg-zinc-950/55 p-2.5 backdrop-blur-md sm:p-3">
                <p className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/55">
                  More featured work
                </p>
                <ol className="space-y-1">
                  {supportingCaseStudies.map((caseStudy, index) => (
                    <FeaturedIndex key={caseStudy._id} caseStudy={caseStudy} index={index} />
                  ))}
                </ol>
              </nav>
            ) : null}
          </div>
        </article>
      </Slide>
    </section>
  );
}
