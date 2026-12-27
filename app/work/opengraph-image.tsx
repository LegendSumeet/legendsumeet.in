import { createOgImage, ogImageSize } from "@/lib/og-image";

export const alt = "Case studies by Sumeet Vishwakarma";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    eyebrow: "Case studies",
    title: "Products, systems, and engineering work.",
    description:
      "Case studies covering the challenge, contribution, technology, and outcomes.",
  });
}
