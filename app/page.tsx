import { profileQuery } from "@/lib/sanity.query";
import type { ProfileType } from "@/types";
import HeroSvg from "./assets/icons/HeroSvg";
import Job from "./components/pages/Job";
import FeaturedCaseStudies from "./components/pages/FeaturedCaseStudies";
import Social from "./components/shared/Social";
import { Slide } from "./animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import JsonLd from "./components/shared/JsonLd";
import { buildMetadata, siteConfig } from "@/lib/seo";
import { profilePageSchema, schemaGraph } from "@/lib/schema";
import Link from "next/link";

export const metadata = buildMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

export default async function Home() {
  const profile: ProfileType = await sanityFetch({
    query: profileQuery,
    tags: ["profile"],
  });

  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6 lg:mt-32 mt-20">
      <JsonLd
        data={schemaGraph(
          profilePageSchema("/", "Sumeet Vishwakarma — AI Full-Stack Engineer"),
        )}
      />
      <section className="mb-20 grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1fr)_16rem] md:items-center md:gap-8 xl:grid-cols-[minmax(0,1fr)_28rem] xl:gap-16">
        <div key={profile?._id} className="w-full max-w-2xl">
          <Slide>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border dark:border-zinc-800 border-zinc-200 dark:bg-primary-bg/60 bg-white/70 px-3 py-1.5 text-[11px] sm:text-xs font-medium tracking-wide dark:text-zinc-300 text-zinc-600">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-secondary-color shadow-[0_0_10px_rgba(12,206,107,0.6)]"
              />
              <span className="whitespace-nowrap">
                {profile?.location?.replace(/,\s*/g, ", ") ?? siteConfig.location}
              </span>
              <span aria-hidden="true" className="text-zinc-400">·</span>
              <span className="whitespace-nowrap">AI ENGINEER</span>
            </p>
            <h1 className="font-incognito font-semibold tracking-tight text-4xl sm:text-5xl xl:text-[3.5rem] mb-6 leading-[1.08] text-balance">
              {profile?.headline ?? "Founding Engineer building AI-native products and platforms"}
            </h1>
            <p className="text-lg dark:text-zinc-300 text-zinc-700 leading-relaxed max-w-xl text-pretty">
              {profile?.shortBio ?? siteConfig.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="inline-flex items-center justify-center rounded-md border border-transparent bg-secondary-color px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-primary-color focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-color"
              >
                Explore case studies
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md border dark:border-zinc-700 border-zinc-300 dark:bg-zinc-900/60 bg-white/70 px-5 py-2.5 text-sm font-medium transition-colors hover:dark:border-zinc-500 hover:border-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-color"
              >
                Get in touch
              </Link>
            </div>
          </Slide>
          <Slide delay={0.1}>
            <Social type="social" />
          </Slide>
        </div>
        <Slide delay={0.14}>
          <div className="relative isolate flex w-full items-center justify-center md:order-last md:max-w-[16rem] xl:max-w-[450px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[12%] -z-10 rounded-full bg-[radial-gradient(circle,rgba(51,224,146,0.13),transparent_68%)] blur-2xl"
            />
            <HeroSvg />
          </div>
        </Slide>
      </section>
      <FeaturedCaseStudies />
      <Job />
    </main>
  );
}
