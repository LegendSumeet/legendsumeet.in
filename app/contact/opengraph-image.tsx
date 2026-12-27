import { createOgImage, ogImageSize } from "@/lib/og-image";

export const alt = "Contact Sumeet Vishwakarma";
export const size = ogImageSize;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    eyebrow: "Contact",
    title: "Discuss AI engineering and full-stack product development.",
    description:
      "Contact Sumeet Vishwakarma by email or through verified professional and developer profiles.",
  });
}