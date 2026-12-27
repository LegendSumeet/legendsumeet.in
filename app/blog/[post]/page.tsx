import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import type { PostType } from "@/types";
import { singlePostQuery } from "@/lib/sanity.query";
import { PortableText, toPlainText } from "@portabletext/react";
import { CustomPortableText } from "../../components/shared/CustomPortableText";
import { BiChevronRight, BiSolidTime, BiTime } from "react-icons/bi";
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

const fallbackImage: string =
  "https://pub-aeb4b56fc7304a9da5d176334162ca95.r2.dev/Black%20and%20Purple%20Modern%20Graphic%20Design%20Business%20Card/2.png";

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

  const publishedTime = post.date || post._createdAt;
  const modifiedTime = post._updatedAt || publishedTime;

  return buildMetadata({
    title: pageTitle(post.title),
    description: truncateText(post.description, 160),
    path: `/blog/${slug}`,
    canonicalUrl: post.canonicalLink,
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
  const answerSummary = postSummaries[slug] ?? post.description;

  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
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
        <Slide className="relative flex items-center gap-x-2 border-b dark:border-zinc-800 border-zinc-200 pb-8">
          <Link
            href="/blog"
            className="whitespace-nowrap dark:text-zinc-400 text-zinc-400 hover:dark:text-white hover:text-zinc-700 text-sm border-b dark:border-zinc-700 border-zinc-200"
          >
            cd ..
          </Link>
          <BiChevronRight />
          <p className="text-zinc-400 text-sm truncate">{post.title}</p>
        </Slide>
      </header>

      <article>
        <Slide
          className="grid lg:grid-cols-[75%,25%] grid-cols-1 relative"
          delay={0.1}
        >
          <div className="min-h-full lg:border-r border-r-0 dark:border-zinc-800 border-zinc-200 pt-10 pb-4 lg:pr-6 px-0">
            <div className="flex items-center flex-wrap gap-4 text-md mb-8 dark:text-zinc-400 text-zinc-600">
              <div className="flex items-center gap-x-2">
                <HiCalendar aria-hidden="true" />
                <time dateTime={publishedTime}>
                  Published {formatDate(publishedTime)}
                </time>
              </div>
              {post._updatedAt ? (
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

            <div className="relative w-full h-40 pt-[52.5%]">
              <Image
                className="rounded-xl border dark:border-zinc-800 border-zinc-100 object-cover"
                fill
                sizes="(min-width: 1024px) 75vw, 100vw"
                src={post.coverImage?.image || fallbackImage}
                alt={post.coverImage?.alt || `${post.title} cover image`}
                quality={80}
                placeholder={post.coverImage?.lqip ? "blur" : "empty"}
                blurDataURL={post.coverImage?.lqip || ""}
                priority
              />
            </div>

            <div className="mt-8 dark:text-zinc-400 text-zinc-600 leading-relaxed tracking-tight text-lg">
              <PortableText value={post.body} components={CustomPortableText} />
            </div>
          </div>

          <aside className="flex flex-col lg:max-h-full h-max gap-y-8 sticky top-2 bottom-auto right-0 py-10 lg:px-6 px-0">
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
                    alt={post.author.photo.alt}
                    fill
                    sizes="48px"
                    className="dark:bg-zinc-800 bg-zinc-300 rounded-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-lg tracking-tight">
                    {post.author.name}
                  </h3>
                  <a
                    href={post.author.twitterUrl}
                    className="text-blue-500 text-sm"
                    rel="noreferrer noopener"
                    target="_blank"
                  >
                    {`@${post.author.twitterUrl.split("twitter.com/")[1]}`}
                  </a>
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

            <section className="border-b dark:border-zinc-800 border-zinc-200 pb-10">
              <h2 className="text-xl font-semibold tracking-tight mb-4">
                Featured
              </h2>
              <FeaturedPosts params={params.post} />
            </section>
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
        <Link href="/projects" className="hover:text-primary-color underline">
          View projects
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
