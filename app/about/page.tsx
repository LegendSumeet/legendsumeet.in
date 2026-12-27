import Image from "next/image";
import { profileQuery } from "@/lib/sanity.query";
import type { ProfileType } from "@/types";
import { PortableText } from "@portabletext/react";
import { BiEnvelope, BiLinkExternal, BiSolidDownload } from "react-icons/bi";
import { CustomPortableText } from "../components/shared/CustomPortableText";
import Heroes from "../components/pages/Heroes";
import Usage from "../components/pages/Usage";
import { Slide } from "../animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import RefLink from "../components/shared/RefLink";
import JsonLd from "../components/shared/JsonLd";
import FAQ from "../components/shared/FAQ";
import { aboutFaqs } from "@/lib/faq";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  profilePageSchema,
  schemaGraph,
} from "@/lib/schema";

export const metadata = buildMetadata({
  title: "About Sumeet Vishwakarma | AI Full-Stack Software Engineer",
  description:
    "Learn about Sumeet Vishwakarma, a Mumbai-based AI Full-Stack Software Engineer building LLM workflows, backend systems, and scalable web applications.",
  path: "/about",
  type: "profile",
});

const answerSummary =
  "Sumeet Vishwakarma is an AI Full-Stack Software Engineer and Founding Engineer at Phablo AI in Mumbai, India. He designs production-grade backend systems, LLM-powered workflows, and intelligent automation pipelines, with experience spanning RAG, AI agents, NestJS, PostgreSQL, React, Flutter, and cloud infrastructure.";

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
                I&apos;m {profile?.fullName ?? "Sumeet Vishwakarma"}. I live in{" "}
                {profile?.location ?? "Mumbai, India"}, where I build the future.
              </h1>

              <p className="mb-6 text-lg dark:text-zinc-300 text-zinc-700 leading-relaxed">
                {answerSummary}
              </p>
              <div className="dark:text-zinc-400 text-zinc-600 leading-relaxed">
                {profile?.fullBio ? (
                  <PortableText
                    value={profile?.fullBio}
                    components={CustomPortableText}
                  />
                ) : (
                  "Your bio information will show up here"
                )}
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
                    alt={profile?.profileImage.alt || "Sumeet Vishwakarma"}
                    placeholder="blur"
                    blurDataURL={profile?.profileImage.lqip}
                    priority
                  />
                ) : (
                  <div className="h-96 w-[400px] bg-zinc-500 mb-4"></div>
                )}

                <div className="flex flex-col text-center gap-y-4">
                  <div className="flex items-center gap-x-3">
                    <RefLink
                      href="https://cdn.sanity.io/files/udtg8b8i/production/c1b8698d86f52ead05c35f4b5e883e0fc59df12f.pdf"
                      className="flex items-center justify-center text-center gap-x-2 basis-[90%] dark:bg-primary-bg bg-zinc-100 border border-transparent dark:hover:border-zinc-700 hover:border-zinc-200 rounded-md py-2 text-lg font-incognito font-semibold"
                    >
                      View Résumé <BiLinkExternal className="text-base" />
                    </RefLink>
                    <a
                      href={`${profile?.resumeURL}?dl=${profile?.fullName}-resume.pdf`}
                      className="flex items-center justify-center text-center dark:text-primary-color text-secondary-color hover:underline basis-[10%] dark:bg-primary-bg bg-zinc-100 border border-transparent dark:hover:border-zinc-700 hover:border-zinc-200 rounded-md py-3 text-lg"
                      title="Download Resume"
                    >
                      <BiSolidDownload
                        className="text-lg"
                        aria-label="Download Resume"
                      />
                    </a>
                  </div>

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
      </div>
    </main>
  );
}
