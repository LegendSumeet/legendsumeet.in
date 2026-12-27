import Image from "next/image";
import { BiBriefcase, BiLinkExternal } from "react-icons/bi";
import { RiBriefcase3Fill } from "react-icons/ri";
import { jobQuery } from "@/lib/sanity.query";
import type { JobType } from "@/types";
import { formatDate } from "@/app/utils/date";
import { Slide } from "@/app/animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import RefLink from "@/app/components/shared/RefLink";
import EmptyState from "@/app/components/shared/EmptyState";

export default async function Job() {
  const jobs: JobType[] = await sanityFetch({
    query: jobQuery,
    tags: ["job"],
  });

  return (
    <section aria-labelledby="experience-heading" className="mt-20 md:mt-24">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-secondary-color">
            Career path
          </p>
          <h2 id="experience-heading" className="font-incognito text-3xl font-bold tracking-tight sm:text-4xl">
            Work experience
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            Roles where I&apos;ve built products, platforms, and production systems.
          </p>
        </div>
        {jobs.length ? (
          <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-zinc-200 bg-white/60 px-3 py-2 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:bg-primary-bg/40 dark:text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary-color" />
            {jobs.length} {jobs.length === 1 ? "role" : "roles"}
          </span>
        ) : null}
      </div>

      {jobs.length ? (
        <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-4 before:top-6 before:w-px before:bg-emerald-500/25 sm:before:left-5">
          {jobs.map((job, index) => (
            <li key={job._id} className="relative pl-11 sm:pl-14">
              <span className="absolute left-0 top-5 z-10 grid h-8 w-8 place-items-center rounded-full border border-emerald-500/30 bg-white font-incognito text-xs font-semibold text-secondary-color dark:bg-zinc-950 sm:top-6 sm:h-10 sm:w-10 sm:text-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Slide delay={0.05 + (index % 3) * 0.04}>
                <article className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white/70 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-primary-bg/45 dark:hover:border-zinc-600">
                  <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-7">
                    <div className="min-w-0">
                      <header className="flex items-center gap-3.5">
                        <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-950">
                          {job.logo?.startsWith("https://") ? (
                            <Image
                              src={job.logo}
                              width={40}
                              height={40}
                              alt={`${job.name} logo`}
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <BiBriefcase aria-hidden="true" className="text-xl text-secondary-color" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-incognito text-xl font-semibold leading-tight tracking-tight sm:text-2xl">
                            {job.name}
                          </h3>
                          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">{job.jobTitle}</p>
                        </div>
                      </header>

                      <p className="mt-5 max-w-3xl text-sm leading-6 text-zinc-600 dark:text-zinc-400 sm:text-base sm:leading-7">
                        {job.description}
                      </p>

                      {job.url?.startsWith("https://") ? (
                        <RefLink
                          href={job.url}
                          className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 underline underline-offset-4 transition-colors hover:text-secondary-color dark:text-zinc-300"
                        >
                          {`Visit ${job.name}`} <BiLinkExternal aria-hidden="true" />
                        </RefLink>
                      ) : null}
                    </div>

                    <aside className="flex flex-col justify-center gap-3 border-t border-zinc-200 pt-4 dark:border-zinc-800 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Timeline</p>
                        <p className="mt-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-100">
                          <time dateTime={job.startDate}>{formatDate(job.startDate)}</time>
                          {job.endDate ? (
                            <>
                              <span aria-hidden="true"> – </span>
                              <time dateTime={job.endDate}>{formatDate(job.endDate)}</time>
                            </>
                          ) : null}
                        </p>
                      </div>
                      <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${job.endDate ? "bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400" : "bg-emerald-500/10 text-secondary-color"}`}>
                        <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${job.endDate ? "bg-zinc-400" : "bg-secondary-color"}`} />
                        {job.endDate ? "Previous role" : "Current role"}
                      </span>
                    </aside>
                  </div>
                </article>
              </Slide>
            </li>
          ))}
        </ol>
      ) : (
        <EmptyState
          icon={<RiBriefcase3Fill aria-hidden="true" />}
          title="Work experience not provided"
          message="Add work experience in Sanity to share the roles and engineering work behind the products."
        />
      )}
    </section>
  );
}
