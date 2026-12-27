import Image from "next/image";
import Link from "next/link";
import { BiLinkExternal, BiTime } from "react-icons/bi";
import { HiCalendar } from "react-icons/hi";
import { toPlainText } from "@portabletext/react";
import { Slide } from "@/app/animation/Slide";
import EmptyState from "@/app/components/shared/EmptyState";
import { sanityFetch } from "@/lib/sanity.client";
import { postsQuery } from "@/lib/sanity.query";
import { formatDate } from "@/app/utils/date";
import { readTime } from "@/app/utils/readTime";
import type { PostType } from "@/types";

function ArticleMeta({ post }: { post: PostType }) {
  const publishedAt = post.date || post._createdAt;
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs uppercase tracking-wider text-zinc-500">
      <span className="inline-flex items-center gap-1.5">
        <HiCalendar aria-hidden="true" />
        <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <BiTime aria-hidden="true" /> {readTime(toPlainText(post.body))}
      </span>
    </div>
  );
}

function Cover({ post, sizes }: { post: PostType; sizes: string }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden dark:bg-zinc-800 bg-zinc-100">
      {post.coverImage?.image ? (
        <Image
          src={post.coverImage.image}
          alt={post.coverImage.alt || `${post.title} cover image`}
          fill
          sizes={sizes}
          quality={80}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          priority={sizes.startsWith("(min-width: 1024px) 55vw")}
          placeholder={post.coverImage.lqip ? "blur" : "empty"}
          blurDataURL={post.coverImage.lqip || undefined}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-200 via-zinc-100 to-emerald-100 dark:from-zinc-800 dark:via-zinc-900 dark:to-emerald-950" />
      )}
    </div>
  );
}

export default async function Posts() {
  const posts: PostType[] = await sanityFetch({
    query: postsQuery,
    tags: ["Post"],
  });
  const publishedPosts = posts.filter((post) => post.isPublished === true);
  const [leadPost, ...otherPosts] = publishedPosts;

  if (!leadPost) return <EmptyState value="Blog Post" />;

  return (
    <section aria-label="Published articles" className="space-y-5 pb-12">
      <Slide delay={0.08}>
        <article>
          <Link
            href={`/blog/${leadPost.slug}`}
            className="group grid min-w-0 overflow-hidden rounded-2xl border dark:border-zinc-800 border-zinc-200 dark:bg-primary-bg/50 bg-white/75 transition-colors hover:dark:border-zinc-600 hover:border-zinc-300 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
          >
            <Cover
              post={leadPost}
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
            <div className="flex flex-col justify-center p-5 sm:p-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-secondary-color">
                Latest article
              </p>
              <h2 className="font-incognito text-2xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-secondary-color sm:text-3xl">
                {leadPost.title}
              </h2>
              <p className="mt-4 leading-7 dark:text-zinc-400 text-zinc-600">
                {leadPost.description}
              </p>
              <div className="mt-5">
                <ArticleMeta post={leadPost} />
              </div>
              <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold dark:text-zinc-200 text-zinc-800">
                Read article <BiLinkExternal aria-hidden="true" />
              </span>
            </div>
          </Link>
        </article>
      </Slide>

      {otherPosts.length ? (
        <div className="grid gap-5 md:grid-cols-2">
          {otherPosts.map((post, index) => (
            <Slide key={post._id} delay={0.1 + (index % 2) * 0.04}>
              <article className="h-full">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border dark:border-zinc-800 border-zinc-200 dark:bg-primary-bg/50 bg-white/70 transition-colors hover:dark:border-zinc-600 hover:border-zinc-300"
                >
                  <Cover post={post} sizes="(min-width: 768px) 50vw, 100vw" />
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-incognito text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-secondary-color">
                      {post.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-6 dark:text-zinc-400 text-zinc-600">
                      {post.description}
                    </p>
                    <div className="mt-5">
                      <ArticleMeta post={post} />
                    </div>
                  </div>
                </Link>
              </article>
            </Slide>
          ))}
        </div>
      ) : null}
    </section>
  );
}
