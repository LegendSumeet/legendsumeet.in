import type { MetadataRoute } from "next";
import { sanityFetch } from "@/lib/sanity.client";
import {
  sitemapPostsQuery,
  sitemapProfileQuery,
  sitemapCaseStudiesQuery,
} from "@/lib/sanity.query";
import { absoluteUrl } from "@/lib/seo";

type SitemapPost = {
  slug: string;
  _updatedAt?: string;
  _createdAt: string;
  date?: string;
};

type SitemapWork = { slug: string; _updatedAt?: string };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, workItems, profile] = await Promise.all([
    sanityFetch<SitemapPost[]>({
      query: sitemapPostsQuery,
      tags: ["Post"],
    }),
    sanityFetch<SitemapWork[]>({
      query: sitemapCaseStudiesQuery,
      tags: ["caseStudy"],
    }),
    sanityFetch<{ _updatedAt?: string }>({
      query: sitemapProfileQuery,
      tags: ["profile"],
    }),
  ]);

  const profileUpdated = profile?._updatedAt
    ? new Date(profile._updatedAt)
    : undefined;
  const postsUpdated = posts[0]?._updatedAt
    ? new Date(posts[0]._updatedAt)
    : profileUpdated;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: profileUpdated,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/about"),
      lastModified: profileUpdated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/work"),
      lastModified: workItems[0]?._updatedAt
        ? new Date(workItems[0]._updatedAt)
        : profileUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/blog"),
      lastModified: postsUpdated,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/photos"),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: profileUpdated,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post._updatedAt || post.date || post._createdAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const workRoutes: MetadataRoute.Sitemap = workItems.map((item) => ({
    url: absoluteUrl(`/work/${item.slug}`),
    lastModified: item._updatedAt ? new Date(item._updatedAt) : undefined,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...postRoutes, ...workRoutes];
}
