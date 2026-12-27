import Image from "next/image";
import Link from "next/link";
import { profileQuery } from "@/lib/sanity.query";
import type { ProfileType } from "@/types";
import { PortableText } from "@portabletext/react";
import { BiEnvelope, BiLinkExternal, BiSolidDownload } from "react-icons/bi";
import { CustomPortableText } from "../components/shared/CustomPortableText";
import Heroes from "../components/pages/Heroes";
import Usage from "../components/pages/Usage";
import { Slide } from "../animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import JsonLd from "../components/shared/JsonLd";
import FAQ from "../components/shared/FAQ";
import { aboutFaqs } from "@/lib/faq";
import { buildMetadata, siteConfig } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  profilePageSchema,
  schemaGraph,
} from "@/lib/schema";

export const metadata = buildMetadata({
  title: "About Sumeet Vishwakarma | AI Full-Stack Software Engineer",
  description:
    "Learn about Sumeet Vishwakarma, a Mumbai-based Founding Engineer at Reaasi, building AI-native products, web and mobile apps, AI agents, and RAG workflows.",
  path: "/about",
  type: "profile",
});

const answerSummary =
  "Sumeet Vishwakarma is a Mumbai-based Founding Engineer at Reaasi, building technology for an AI-native D2C brand. His experience includes AI agents, LLM workflows, RAG pipelines, NestJS, PostgreSQL, React, Flutter, and cloud infrastructure.";

export default async function About() {
  const profile: ProfileType = await sanityFetch({
    query: profileQuery,
    tags: ["profile"],
  });

  return (
    <main className="relative lg:max-w-7xl mx-auto max-w-3xl md:px-16 px-6">
      <JsonLd
        data={schemaGraph(
          profilePageSchema("/about", "About Sumeet Vishwakarma"),
          faqSchema(aboutFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        )}
      />
      <div key={profile?._id}>
        <section className="relative grid lg:grid-cols-custom grid-cols-1 gap-x-6 justify-items-center">
          <div className="order-2 lg:order-none">
            <Slide>
          <h1 className="font-incognito font-semibold tracking-tight sm:text-5xl text-3xl lg:leading-tight basis-1/2 mb-8">
                I&apos;m {profile?.fullName ?? siteConfig.name}. I live in{" "}
                {profile?.location ?? siteConfig.location}, where I build products and AI systems.
              </h1>

              <p className="mb-6 text-lg dark:text-zinc-300 text-zinc-700 leading-relaxed">
                {answerSummary}
              </p>
              <div className="dark:text-zinc-400 text-zinc-600 leading-relaxed">
                {profile?.fullBio?.length ? (
                  <PortableText
                    value={profile?.fullBio}
                    components={CustomPortableText}
                  />
                ) : null}
              </div>
            </Slide>
          </div>

          <aside className="flex flex-col lg:justify-self-center justify-self-start gap-y-8 lg:order-1 order-none mb-12">
            <Slide delay={0.1}>
              <div className="sticky top-10">
                {profile?.profileImage.image ? (
                  <Image
                    className="rounded-2xl mb-4 object-cover max-h-96 min-h-96 bg-top"
                    src={profile?.profileImage.image}
                    width={400}
                    height={400}
                    quality={80}
                    alt={profile?.profileImage.alt || "Portrait of Sumeet Vishwakarma"}
                    placeholder="blur"
                    blurDataURL={profile?.profileImage.lqip}
                    priority
                  />
                ) : (
                  <div className="h-96 w-[400px] bg-zinc-500 mb-4"></div>
                )}

                <div className="flex flex-col text-center gap-y-4">
                  {profile?.resumeURL ? (
                    <div className="flex items-center gap-x-3">
                      <a
                        href={profile.resumeURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex basis-[90%] items-center justify-center gap-x-2 rounded-md border border-transparent bg-zinc-100 py-2 text-center font-incognito text-lg font-semibold hover:border-zinc-200 dark:bg-primary-bg dark:hover:border-zinc-700"
                      >
                        View Résumé <BiLinkExternal aria-hidden="true" className="text-base" />
                      </a>
                      <a
                        href={`${profile.resumeURL}${profile.resumeURL.includes("?") ? "&" : "?"}dl=${encodeURIComponent(profile.fullName)}-resume.pdf`}
                        className="flex basis-[10%] items-center justify-center rounded-md border border-transparent bg-zinc-100 py-3 text-center text-lg text-secondary-color hover:border-zinc-200 hover:underline dark:bg-primary-bg dark:text-primary-color dark:hover:border-zinc-700"
                        title="Download résumé"
                      >
                        <BiSolidDownload className="text-lg" aria-label="Download résumé" />
                      </a>
                    </div>
                  ) : null}

                  <a
                    href={`mailto:${profile?.email}`}
                    className="flex items-center gap-x-2 hover:text-primary-color"
                  >
                    <BiEnvelope className="text-lg" />
                    {profile?.email ?? "Email address no available"}
                  </a>
                </div>
              </div>
            </Slide>
          </aside>
        </section>
        <Slide delay={0.14}>
          <Usage />
        </Slide>
        <Heroes />
        <FAQ />
        <nav aria-label="Related pages" className="mt-12 flex flex-wrap gap-x-5 gap-y-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <Link href="/work" className="text-sm underline underline-offset-4 hover:text-secondary-color">
            Explore case studies
          </Link>
          <Link href="/blog" className="text-sm underline underline-offset-4 hover:text-secondary-color">
            Read AI engineering articles
          </Link>
          <Link href="/contact" className="text-sm underline underline-offset-4 hover:text-secondary-color">
            Contact Sumeet
          </Link>
        </nav>
      </div>
    </main>
  );
}
