import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import type { PostType } from "@/types";
import { singlePostQuery } from "@/lib/sanity.query";
import { PortableText, toPlainText } from "@portabletext/react";
import { CustomPortableText } from "../../components/shared/CustomPortableText";
import { BiArrowBack, BiSolidTime, BiTime } from "react-icons/bi";
import { formatDate } from "../../utils/date";
import SharePost from "../../components/shared/SharePost";
import FeaturedPosts from "../../components/pages/FeaturedPosts";
import { Slide } from "../../animation/Slide";
import { urlFor } from "@/lib/sanity.image";
import Comments from "@/app/components/shared/Comments";
import { HiCalendar, HiChat } from "react-icons/hi";
import { sanityFetch } from "@/lib/sanity.client";
import { readTime } from "@/app/utils/readTime";
import PageHeading from "@/app/components/shared/PageHeading";
import JsonLd from "@/app/components/shared/JsonLd";
import { buildMetadata, pageTitle, truncateText } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, schemaGraph } from "@/lib/schema";
import { postSummaries } from "@/lib/post-facts";

type Params = Promise<{ post: string }>;
type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

// Dynamic metadata for SEO
export async function generateMetadata(props: {
  params: Params;
  searchParams: SearchParams;
}): Promise<Metadata> {
  const params = await props.params;
  const slug = params.post;
  const post: PostType = await sanityFetch({
    query: singlePostQuery,
    tags: ["Post"],
    qParams: { slug },
  });

  if (!post) {
    notFound();
  }

  const answerSummary = postSummaries[slug] ?? post.description;
  const publishedTime = post.date || post._createdAt;
  const modifiedTime = post._updatedAt || publishedTime;

  return buildMetadata({
    title: pageTitle(post.title),
    description: truncateText(answerSummary, 160),
    path: `/blog/${slug}`,
    canonicalUrl: post.canonicalLink || undefined,
    type: "article",
    keywords: post.tags,
    publishedTime,
    modifiedTime,
    tags: post.tags,
  });
}

export default async function Post(props: {
  params: Params;
  searchParams: SearchParams;
}) {
  const params = await props.params;
  const slug = params.post;
  const post: PostType = await sanityFetch({
    query: singlePostQuery,
    tags: ["Post"],
    qParams: { slug },
  });

  if (!post) {
    notFound();
  }

  const words = toPlainText(post.body);
  const publishedTime = post.date || post._createdAt;
  const modifiedTime = post._updatedAt || publishedTime;
  const showUpdated = modifiedTime.slice(0, 10) !== publishedTime.slice(0, 10);
  const answerSummary = postSummaries[slug] ?? post.description;

  return (
    <main className="mx-auto max-w-6xl px-6 md:px-12">
      <JsonLd
        data={schemaGraph(
          articleSchema({
            title: post.title,
            slug,
            description: answerSummary,
            image: post.coverImage?.image,
            datePublished: publishedTime,
            dateModified: modifiedTime,
            tags: post.tags,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Writing", path: "/blog" },
            { name: post.title, path: `/blog/${slug}` },
          ]),
        )}
      />
      <header>
        <Slide className="relative flex items-center gap-2 border-b dark:border-zinc-800 border-zinc-200 pb-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 whitespace-nowrap text-sm dark:text-zinc-400 text-zinc-500 transition-colors hover:text-secondary-color"
          >
            <BiArrowBack aria-hidden="true" /> All articles
          </Link>
          <span aria-hidden="true" className="text-zinc-400">/</span>
          <p className="truncate text-sm dark:text-zinc-400 text-zinc-500">{post.title}</p>
        </Slide>
      </header>

      <article>
        <Slide
          className="relative grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-10"
          delay={0.1}
        >
          <div className="min-w-0 pt-8 pb-4">
            <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm dark:text-zinc-400 text-zinc-600">
              <div className="flex items-center gap-x-2">
                <HiCalendar aria-hidden="true" />
                <time dateTime={publishedTime}>
                  Published {formatDate(publishedTime)}
                </time>
              </div>
              {showUpdated ? (
                <div className="flex items-center gap-x-2">
                  <BiTime aria-hidden="true" />
                  <time dateTime={modifiedTime}>
                    Updated {formatDate(modifiedTime)}
                  </time>
                </div>
              ) : null}
              <Link
                href="#comments"
                className="flex items-center gap-x-2 dark:text-primary-color text-tertiary-color"
              >
                <HiChat />
                <div className="#comments">Comments</div>
              </Link>
              <div className="flex items-center gap-x-2">
                <BiSolidTime />
                <div className="">{readTime(words)}</div>
              </div>
            </div>

            <PageHeading title={post.title} description={answerSummary} />

            <div className="relative mt-2 aspect-[16/9] overflow-hidden rounded-xl border dark:border-zinc-800 border-zinc-200 dark:bg-zinc-800 bg-zinc-100">
              {post.coverImage?.image ? (
                <Image
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 760px, 100vw"
                  src={post.coverImage.image}
                  alt={post.coverImage.alt || `${post.title} cover image`}
                  quality={80}
                  placeholder={post.coverImage.lqip ? "blur" : "empty"}
                  blurDataURL={post.coverImage.lqip || undefined}
                  priority
                />
              ) : (
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-zinc-200 via-zinc-100 to-emerald-100 dark:from-zinc-800 dark:via-zinc-900 dark:to-emerald-950" />
              )}
            </div>

            <div className="mt-8 text-base leading-8 tracking-tight dark:text-zinc-300 text-zinc-700 sm:text-lg">
              <PortableText value={post.body} components={CustomPortableText} />
            </div>
          </div>

          <aside className="flex h-max min-w-0 flex-col gap-y-7 border-t pt-8 dark:border-zinc-800 border-zinc-200 lg:sticky lg:top-8 lg:border-t-0 lg:py-8 lg:pt-8">
            <section className="border-b dark:border-zinc-800 border-zinc-200 pb-10">
              <h2 className="dark:text-zinc-400 text-zinc-500 text-sm">
                Written By
              </h2>
              <address className="flex items-center gap-x-3 mt-4 not-italic">
                <div className="relative w-12 h-12">
                  <Image
                    src={urlFor(post.author.photo.image)
                      .width(80)
                      .height(80)
                      .url()}
                    alt={post.author.photo.alt || `Profile photo of ${post.author.name}`}
                    fill
                    sizes="48px"
                    className="dark:bg-zinc-800 bg-zinc-300 rounded-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-lg tracking-tight">
                    {post.author.name}
                  </h3>
                  {post.author.twitterUrl ? (
                    <a
                      href={post.author.twitterUrl}
                      className="text-sm text-secondary-color hover:underline"
                      rel="noreferrer noopener"
                      target="_blank"
                    >
                      @{new URL(post.author.twitterUrl).pathname.split("/").filter(Boolean).at(-1)}
                    </a>
                  ) : null}
                  <Link
                    href="/about"
                    className="block text-sm mt-1 hover:text-primary-color"
                  >
                    About the author
                  </Link>
                </div>
              </address>
            </section>

            <section className="border-b dark:border-zinc-800 border-zinc-200 pb-10">
              <h2 className="text-xl font-semibold tracking-tight mb-4">
                Tags
              </h2>
              <ul className="flex flex-wrap items-center gap-2 tracking-tight">
                {post.tags.map((tag, id) => (
                  <li
                    key={id}
                    className="dark:bg-primary-bg bg-zinc-100 border dark:border-zinc-800 border-zinc-200 rounded-md px-2 py-1 text-sm"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </section>

            <SharePost
              title={post.title}
              slug={post.slug}
              description={post.description}
            />

            <FeaturedPosts params={params.post} />
          </aside>
        </Slide>
      </article>

      <section
        id="comments"
        className="max-w-3xl mt-10 lg:border-t dark:border-zinc-800 border-zinc-200 lg:py-10 pt-0"
      >
        <h2 className="lg:text-4xl text-3xl font-semibold tracking-tight mb-8">
          Comments
        </h2>
        <Comments />
      </section>

      <nav
        aria-label="Related pages"
        className="max-w-3xl lg:py-10 pt-0 flex flex-wrap gap-x-6 gap-y-3"
      >
        <Link href="/blog" className="hover:text-primary-color underline">
          More AI engineering articles
        </Link>
        <Link href="/work" className="hover:text-primary-color underline">
          Explore case studies
        </Link>
        <Link href="/about" className="hover:text-primary-color underline">
          About Sumeet Vishwakarma
        </Link>
        <Link href="/contact" className="hover:text-primary-color underline">
          Contact Sumeet
        </Link>
      </nav>
    </main>
  );
}
