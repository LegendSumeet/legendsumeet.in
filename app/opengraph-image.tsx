import { createOgImage, ogImageSize } from "@/lib/og-image";

export const alt = "Sumeet Vishwakarma — Founding Engineer & AI Full-Stack Software Engineer";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    eyebrow: "Portfolio",
    title: "Building production AI systems and scalable SaaS platforms.",
    description:
      "AI Full-Stack Software Engineer working across RAG pipelines, LLM agents, backend architecture, and modern web applications.",
  });
}