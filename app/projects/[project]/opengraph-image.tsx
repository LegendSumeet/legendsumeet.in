import { createOgImage, ogImageSize } from "@/lib/og-image";
import { sanityFetch } from "@/lib/sanity.client";
import { singleProjectQuery } from "@/lib/sanity.query";
import type { ProjectType } from "@/types";

export const alt = "Project by Sumeet Vishwakarma";
export const size = ogImageSize;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const { project: slug } = await params;
  const project: ProjectType = await sanityFetch({
    query: singleProjectQuery,
    tags: ["project"],
    qParams: { slug },
  });

  return createOgImage({
    eyebrow: "Project",
    title: project?.name ?? "Project by Sumeet Vishwakarma",
    description:
      project?.tagline ??
      "AI and full-stack software engineering by Sumeet Vishwakarma.",
  });
}