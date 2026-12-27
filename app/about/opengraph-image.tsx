import { createOgImage, ogImageSize } from "@/lib/og-image";

export const alt = "About Sumeet Vishwakarma";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    eyebrow: "About",
    title: "AI engineering, scalable systems, and product development.",
    description:
      "Biography, experience, education, and the engineering stack behind Sumeet Vishwakarma’s work.",
  });
}