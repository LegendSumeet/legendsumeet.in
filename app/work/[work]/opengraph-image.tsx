import { createOgImage, ogImageSize } from "@/lib/og-image";
import { sanityFetch } from "@/lib/sanity.client";
import { singleCaseStudyQuery } from "@/lib/sanity.query";
import type { WorkType } from "@/types";

export const size = ogImageSize;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ work: string }>;
}) {
  const { work: slug } = await params;
  const item = await sanityFetch<WorkType | null>({
    query: singleCaseStudyQuery,
    tags: ["caseStudy"],
    qParams: { slug },
  });

  return createOgImage({
    eyebrow: item?.organization ?? item?.category ?? "Case study",
    title: item?.title ?? "Work by Sumeet Vishwakarma",
    description:
      item?.summary ?? "Products and systems built with company teams.",
  });
}
