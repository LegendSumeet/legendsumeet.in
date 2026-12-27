import Image from "next/image";
import Link from "next/link";
import { postsQuery } from "@/lib/sanity.query";
import type { PostType } from "@/types";
import { sanityFetch } from "@/lib/sanity.client";

export default async function FeaturedPosts({ params }: { params?: string }) {
  const posts: PostType[] = await sanityFetch({
    query: postsQuery,
    tags: ["Post"],
  });
  const featured = posts.filter(
    (post) => post.featured && post.isPublished && post.slug !== params,
  );

  if (featured.length === 0) return null;

  return (
    <section className="border-b dark:border-zinc-800 border-zinc-200 pb-8">
      <h2 className="mb-4 font-incognito text-xl font-semibold tracking-tight">Featured articles</h2>
      <div className="space-y-3">
        {featured.map((post) => (
          <article key={post._id}>
            <Link
              href={`/blog/${post.slug}`}
              className="group flex gap-3 rounded-lg border dark:border-zinc-800 border-zinc-200 dark:bg-primary-bg/50 bg-white/70 p-3 transition-colors hover:dark:border-zinc-600 hover:border-zinc-300"
            >
              <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-md dark:bg-zinc-800 bg-zinc-100">
                {post.coverImage?.image ? (
                  <Image
                    src={post.coverImage.image}
                    alt={post.coverImage.alt || `${post.title} cover image`}
                    fill
                    sizes="80px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    placeholder={post.coverImage.lqip ? "blur" : "empty"}
                    blurDataURL={post.coverImage.lqip || undefined}
                  />
                ) : null}
              </div>
              <div className="min-w-0 self-center">
                <h3 className="line-clamp-2 font-incognito text-sm font-semibold leading-5 group-hover:text-secondary-color">
                  {post.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-500">Read featured article</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
