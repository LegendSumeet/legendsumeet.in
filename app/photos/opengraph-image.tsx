import { createOgImage, ogImageSize } from "@/lib/og-image";

export const alt = "Photos by Sumeet Vishwakarma";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    eyebrow: "Photos",
    title: "Moments beyond the code.",
    description:
      "A small photo collection from Sumeet Vishwakarma, including moments with a guitar.",
  });
}