import { createOgImage, ogImageSize } from "@/lib/og-image";

export const alt = "Projects by Sumeet Vishwakarma";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    eyebrow: "Projects",
    title: "AI products, research tools, and full-stack engineering.",
    description:
      "Explore RawLens, SearchGPT, and the verified architecture and technology behind Sumeet Vishwakarma’s projects.",
  });
}