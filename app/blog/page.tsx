import Link from "next/link";
import Posts from "../components/pages/Posts";
import Social from "../components/shared/Social";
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
    "Read Sumeet Vishwakarma's practical writing on RAG, enterprise AI architecture, and production AI, including retrieval, fine-tuning, and agentic systems.",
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
        title="Writing on AI systems that work in production"
        description="Sumeet Vishwakarma writes practical guides on RAG, LLM agents, and enterprise AI architecture, based on the systems and products he builds."
      >
        <Social type="publication" />
      </PageHeading>
      <Posts />
      <nav aria-label="Related pages" className="mt-12 flex flex-wrap gap-x-5 gap-y-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        <Link href="/work" className="text-sm underline underline-offset-4 hover:text-secondary-color">
          Explore case studies
        </Link>
        <Link href="/about" className="text-sm underline underline-offset-4 hover:text-secondary-color">
          About Sumeet Vishwakarma
        </Link>
        <Link href="/contact" className="text-sm underline underline-offset-4 hover:text-secondary-color">
          Contact Sumeet
        </Link>
      </nav>
    </main>
  );
}
