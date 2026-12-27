import {
  absoluteUrl,
  personId,
  siteConfig,
  websiteId,
} from "@/lib/seo";

type SchemaNode = Record<string, unknown>;

type Breadcrumb = {
  name: string;
  path: string;
};

type ArticleSchemaInput = {
  title: string;
  slug: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  tags?: string[];
};

type WorkSchemaInput = {
  title: string;
  slug: string;
  category: string;
  organization?: string;
  organizationUrl?: string;
  summary: string;
  stack?: string[];
  image?: string;
  createdAt?: string;
  modifiedAt?: string;
};

export function schemaGraph(...nodes: SchemaNode[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

const personNode: SchemaNode = {
  "@type": "Person",
  "@id": personId,
  name: siteConfig.name,
  url: absoluteUrl("/"),
  image: siteConfig.image,
  jobTitle: siteConfig.role,
  description: siteConfig.description,
  email: `mailto:${siteConfig.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  homeLocation: {
    "@type": "Place",
    name: siteConfig.location,
  },
  worksFor: {
    "@type": "Organization",
    name: siteConfig.employer.name,
    ...(siteConfig.employer.url ? { url: siteConfig.employer.url } : {}),
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: siteConfig.education,
  },
  knowsAbout: [
    "Artificial Intelligence",
    "Retrieval-Augmented Generation",
    "Large Language Models",
    "AI Agents",
    "TypeScript",
    "Python",
    "React",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "LangGraph",
    "Docker",
    "Kubernetes",
  ],
  sameAs: [
    siteConfig.social.github,
    siteConfig.social.linkedin,
    siteConfig.social.x,
    siteConfig.social.instagram,
  ],
};

const websiteNode: SchemaNode = {
  "@type": "WebSite",
  "@id": websiteId,
  name: siteConfig.name,
  url: absoluteUrl("/"),
  description: siteConfig.description,
  inLanguage: "en",
  publisher: { "@id": personId },
};

export const siteIdentityGraph = schemaGraph(websiteNode, personNode);

export function profilePageSchema(path: string, name: string) {
  const url = absoluteUrl(path);
  return {
    "@type": "ProfilePage",
    "@id": `${url}#profilepage`,
    url,
    name,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
    about: { "@id": personId },
  };
}

export function contactPageSchema() {
  const url = absoluteUrl("/contact");
  return {
    "@type": "ContactPage",
    "@id": `${url}#contactpage`,
    url,
    name: `Contact ${siteConfig.name}`,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  };
}

export function breadcrumbSchema(items: Breadcrumb[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(items.at(-1)?.path ?? "/")}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function collectionPageSchema({
  path,
  name,
  description,
  items,
}: {
  path: string;
  name: string;
  description: string;
  items: { name: string; path: string }[];
}) {
  const url = absoluteUrl(path);
  return {
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    url,
    name,
    description,
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  };
}

export function workSchema({
  title,
  slug,
  category,
  organization,
  organizationUrl,
  summary,
  stack,
  image,
  createdAt,
  modifiedAt,
}: WorkSchemaInput) {
  const url = absoluteUrl(`/work/${slug}`);
  const programmingLanguage = stack?.filter((technology) =>
    /^(Python|Python \d|TypeScript|JavaScript|Dart|Java|Go|Rust|C\+\+)(\b|$)/i.test(technology),
  );

  return {
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    name: title,
    headline: title,
    description: summary,
    url,
    author: { "@id": personId },
    creator: { "@id": personId },
    ...(createdAt ? { dateCreated: createdAt } : {}),
    ...(modifiedAt ? { dateModified: modifiedAt } : {}),
    ...(image ? { image } : {}),
    ...(stack?.length ? { keywords: stack } : {}),
    ...(programmingLanguage?.length ? { programmingLanguage } : {}),
    ...(organization
      ? {
          provider: {
            "@type": "Organization",
            name: organization,
            ...(organizationUrl ? { url: organizationUrl } : {}),
          },
        }
      : {}),
    genre: category,
    isPartOf: { "@id": websiteId },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    inLanguage: "en",
  };
}

export function articleSchema({
  title,
  slug,
  description,
  image,
  datePublished,
  dateModified,
  tags,
}: ArticleSchemaInput) {
  const url = absoluteUrl(`/blog/${slug}`);

  return {
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: title,
    name: title,
    description,
    image: image ? [image] : [absoluteUrl("/blog/opengraph-image")],
    author: { "@id": personId },
    publisher: { "@id": personId },
    datePublished,
    dateModified: dateModified ?? datePublished,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: { "@id": websiteId },
    inLanguage: "en",
    keywords: tags?.join(", "),
    articleSection: tags,
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl("/about")}#faq`,
    url: absoluteUrl("/about"),
    name: "Frequently asked questions about Sumeet Vishwakarma",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
