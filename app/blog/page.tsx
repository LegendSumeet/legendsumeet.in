import { BiDetail } from "react-icons/bi";
import Posts from "../components/pages/Posts";
import Social from "../components/shared/Social";
import { Slide } from "../animation/Slide";
import PageHeading from "@/app/components/shared/PageHeading";
import JsonLd from "@/app/components/shared/JsonLd";
import { sanityFetch } from "@/lib/sanity.client";
import { postsQuery } from "@/lib/sanity.query";
import type { PostType } from "@/types";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  collectionPageSchema,
  schemaGraph,
} from "@/lib/schema";

export const metadata = buildMetadata({
  title: "AI Engineering & RAG Articles | Sumeet Vishwakarma",
  description:
    "Read Sumeet Vishwakarma's writing on retrieval-augmented generation, enterprise AI architecture, and production-ready AI systems, with practical explanations.",
  path: "/blog",
});

export default async function Blog() {
  const posts: PostType[] = await sanityFetch({
    query: postsQuery,
    tags: ["Post"],
  });
  const publishedPosts = posts.filter((post) => post.isPublished === true);

  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
      <JsonLd
        data={schemaGraph(
          collectionPageSchema({
            path: "/blog",
            name: "AI engineering articles by Sumeet Vishwakarma",
            description:
              "Technical writing on RAG, fine-tuning, AI agents, and enterprise AI architecture.",
            items: publishedPosts.map((post) => ({
              name: post.title,
              path: `/blog/${post.slug}`,
            })),
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Writing", path: "/blog" },
          ]),
        )}
      />
      <PageHeading
        title="AI engineering, explained visually"
        description="Sumeet Vishwakarma writes about retrieval-augmented generation, enterprise AI architecture, and production-ready LLM systems. These articles break down RAG, fine-tuning, and AI agents with practical explanations for engineers building reliable AI applications, focusing on how each architecture works and when to use it."
      >
        <Social type="publication" />
      </PageHeading>

      <Slide delay={0.1}>
        <div className="flex items-center gap-x-3 mb-8">
          <BiDetail />
          <h2 className="text-xl font-semibold tracking-tight">Explore All</h2>
        </div>
        <Posts />
      </Slide>
    </main>
  );
}
