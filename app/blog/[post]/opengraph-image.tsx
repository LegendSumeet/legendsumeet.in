import { createOgImage, ogImageSize } from "@/lib/og-image";
import { sanityFetch } from "@/lib/sanity.client";
import { singlePostQuery } from "@/lib/sanity.query";
import type { PostType } from "@/types";

export const alt = "Article by Sumeet Vishwakarma";
export const size = ogImageSize;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ post: string }>;
}) {
  const { post: slug } = await params;
  const post: PostType = await sanityFetch({
    query: singlePostQuery,
    tags: ["Post"],
    qParams: { slug },
  });

  return createOgImage({
    eyebrow: "Writing",
    title: post?.title ?? "AI engineering article",
    description:
      post?.description ??
      "Technical writing on AI architecture and production-ready LLM systems.",
  });
}