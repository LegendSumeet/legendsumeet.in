import type { MetadataRoute } from "next";
import { sanityFetch } from "@/lib/sanity.client";
import {
  sitemapPostsQuery,
  sitemapProfileQuery,
  sitemapProjectsQuery,
} from "@/lib/sanity.query";
import { absoluteUrl } from "@/lib/seo";

type SitemapProject = {
  slug: string;
  _updatedAt?: string;
};

type SitemapPost = {
  slug: string;
  _updatedAt?: string;
  _createdAt: string;
  date?: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts, profile] = await Promise.all([
    sanityFetch<SitemapProject[]>({
      query: sitemapProjectsQuery,
      tags: ["project"],
    }),
    sanityFetch<SitemapPost[]>({
      query: sitemapPostsQuery,
      tags: ["Post"],
    }),
    sanityFetch<{ _updatedAt?: string }>({
      query: sitemapProfileQuery,
      tags: ["profile"],
    }),
  ]);

  const profileUpdated = profile?._updatedAt
    ? new Date(profile._updatedAt)
    : undefined;
  const projectsUpdated = projects[0]?._updatedAt
    ? new Date(projects[0]._updatedAt)
    : profileUpdated;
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
      url: absoluteUrl("/projects"),
      lastModified: projectsUpdated,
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

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
    lastModified: project._updatedAt
      ? new Date(project._updatedAt)
      : undefined,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post._updatedAt || post.date || post._createdAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}
