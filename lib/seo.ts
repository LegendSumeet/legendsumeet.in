import type { Metadata } from "next";

export const siteConfig = {
  name: "Sumeet Vishwakarma",
  role: "Founding Engineer & AI Full-Stack Software Engineer",
  url: "https://legendsumeet.in",
  locale: "en_US",
  email: "vishwakarmasumeet01@gmail.com",
  location: "Mumbai, Maharashtra, India",
  title: "Sumeet Vishwakarma | AI Full-Stack Founding Engineer",
  description:
    "Sumeet Vishwakarma is a Mumbai-based Founding Engineer at Reaasi, building AI-native web and mobile products, AI agents, and workflow automation.",
  image:
    "https://cdn.sanity.io/images/udtg8b8i/production/035b64495edea842009f053ba667a0ef5bc58cd5-1360x1700.png",
  defaultOgImagePath: "/opengraph-image",
  twitterHandle: "@legendsumeet",
  social: {
    github: "https://github.com/legendsumeet",
    linkedin: "https://linkedin.com/in/sumeetvishwakarma",
    x: "https://twitter.com/legendsumeet",
    instagram: "https://instagram.com/legendsumeet",
  },
  employer: {
    name: "Reaasi",
    url: "",
  },
  education: "University of Mumbai",
} as const;

export const personId = `${siteConfig.url}/#person`;
export const websiteId = `${siteConfig.url}/#website`;

type SeoOptions = {
  title: string;
  description: string;
  path: string;
  canonicalUrl?: string;
  type?: "website" | "article" | "profile";
  noindex?: boolean;
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
};

export function absoluteUrl(path = "/") {
  if (path === "/") return siteConfig.url;
  return new URL(path, `${siteConfig.url}/`).toString().replace(/\/$/, "");
}

export function truncateText(value: string, maxLength = 160) {
  const normalized = value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

  if (normalized.length <= maxLength) return normalized;

  const shortened = normalized.slice(0, maxLength - 1);
  const lastSpace = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, lastSpace > 0 ? lastSpace : maxLength - 1).trim()}…`;
}

export function pageTitle(title: string) {
  const suffix = ` | ${siteConfig.name}`;
  const availableTitleLength = 60 - suffix.length;
  const baseTitle = title.trim();
  const shortTitle =
    baseTitle.length <= availableTitleLength
      ? baseTitle
      : truncateText(baseTitle, availableTitleLength);
  return `${shortTitle}${suffix}`;
}

export function buildMetadata({
  title,
  description,
  path,
  canonicalUrl,
  type = "website",
  noindex = false,
  keywords,
  publishedTime,
  modifiedTime,
  tags,
}: SeoOptions): Metadata {
  const canonical = canonicalUrl ?? absoluteUrl(path);
  const metaDescription = truncateText(description, 160);
  const socialTitle = truncateText(title, 70);
  const socialDescription = truncateText(metaDescription, 200);
  const socialUrl = noindex ? absoluteUrl("/") : canonical;
  const imageUrl = noindex
    ? absoluteUrl(siteConfig.defaultOgImagePath)
    : `${siteConfig.url}${path === "/" ? siteConfig.defaultOgImagePath : `${path.replace(/\/$/, "")}/opengraph-image`}`;

  return {
    title: { absolute: title },
    description: metaDescription,
    metadataBase: new URL(siteConfig.url),
    applicationName: siteConfig.name,
    icons: {
      icon: "/favicon.ico",
    },
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    keywords,
    alternates: noindex ? {} : { canonical },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url: socialUrl,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${socialTitle}`,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors: [siteConfig.name],
            tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      creator: siteConfig.twitterHandle,
      site: siteConfig.twitterHandle,
      images: [imageUrl],
    },
  };
}
