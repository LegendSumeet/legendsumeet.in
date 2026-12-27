import { createOgImage, ogImageSize } from "@/lib/og-image";

export const alt = "AI engineering articles by Sumeet Vishwakarma";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    eyebrow: "Writing",
    title: "Practical notes on enterprise AI architecture.",
    description:
      "Articles on retrieval-augmented generation, fine-tuning, AI agents, and production-ready LLM systems.",
  });
}