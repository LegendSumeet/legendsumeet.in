import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { singleProjectQuery } from "@/lib/sanity.query";
import type { ProjectType } from "@/types";
import { PortableText } from "@portabletext/react";
import { CustomPortableText } from "@/app/components/shared/CustomPortableText";
import { Slide } from "../../animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import { BiLinkExternal, BiLogoGithub } from "react-icons/bi";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/shared/JsonLd";
import { buildMetadata, pageTitle, truncateText } from "@/lib/seo";
import { breadcrumbSchema, projectSchema, schemaGraph } from "@/lib/schema";
import { projectFacts } from "@/lib/project-facts";
import { formatDate } from "@/app/utils/date";

type Params = Promise<{ project: string }>;
type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

const fallbackImage: string =
  "https://pub-aeb4b56fc7304a9da5d176334162ca95.r2.dev/Black%20and%20Purple%20Modern%20Graphic%20Design%20Business%20Card/4.png";

// Dynamic metadata for SEO
export async function generateMetadata(props: {
  params: Params;
  searchParams: SearchParams;
}): Promise<Metadata> {
  const params = await props.params;
  const slug = params.project;
  const project: ProjectType = await sanityFetch({
    query: singleProjectQuery,
    tags: ["project"],
    qParams: { slug },
  });

  if (!project) notFound();

  const facts = projectFacts[slug];
  const description = truncateText(
    facts?.summary ??
      `${project.name} is a software project by Sumeet Vishwakarma. ${project.tagline}`,
    160,
  );

  const seoTitle =
    project.name.length > 34 ? project.name : `${project.name} — Project`;

  return buildMetadata({
    title: pageTitle(seoTitle),
    description,
    path: `/projects/${slug}`,
    type: "article",
    keywords: facts?.stack,
    publishedTime: project._createdAt,
    modifiedTime: project._updatedAt,
    tags: facts?.stack,
  });
}

export default async function Project(props: {
  params: Params;
  searchParams: SearchParams;
}) {
  const params = await props.params;
  const slug = params.project;
  const project: ProjectType = await sanityFetch({
    query: singleProjectQuery,
    tags: ["project"],
    qParams: { slug },
  });

  if (!project) notFound();

  const facts = projectFacts[slug];
  const isGitHubRepository = project.repository?.includes("github.com");
  const externalUrl =
    project.projectUrl ||
    (!isGitHubRepository ? project.repository : undefined);
  const description =
    facts?.summary ??
    `${project.name} is a software project by Sumeet Vishwakarma. ${project.tagline}`;

  return (
    <main className="max-w-6xl mx-auto lg:px-16 px-8">
      <JsonLd
        data={schemaGraph(
          projectSchema({
            name: project.name,
            slug,
            description,
            image: project.coverImage?.image,
            datePublished: project._createdAt,
            dateModified: project._updatedAt,
            projectUrl: externalUrl,
            repository: isGitHubRepository ? project.repository : undefined,
            programmingLanguages: facts?.stack,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: project.name, path: `/projects/${slug}` },
          ]),
        )}
      />
      <article>
        <Slide>
          <div className="max-w-3xl mx-auto">
            <header className="flex items-start justify-between flex-wrap mb-4 gap-4">
              <h1 className="font-incognito font-black tracking-tight sm:text-5xl text-3xl mb-4 max-w-md">
                {project.name}
              </h1>

              <div className="flex items-center gap-x-2">
                {externalUrl ? (
                  <a
                    href={externalUrl}
                    rel="noreferrer noopener"
                    target="_blank"
                    className="flex items-center gap-x-2 dark:bg-primary-bg bg-secondary-bg dark:text-white text-zinc-700 border border-transparent rounded-md px-4 py-2 duration-200 hover:dark:border-zinc-700 hover:border-zinc-200"
                  >
                    <BiLinkExternal aria-hidden="true" />
                    Live URL
                  </a>
                ) : (
                  <span className="flex items-center gap-x-2 dark:bg-primary-bg bg-secondary-bg text-zinc-500 border border-transparent rounded-md px-4 py-2 opacity-80">
                    <BiLinkExternal aria-hidden="true" />
                    Coming Soon
                  </span>
                )}

                {isGitHubRepository ? (
                  <a
                    href={project.repository}
                    rel="noreferrer noopener"
                    target="_blank"
                    className="flex items-center gap-x-2 dark:bg-primary-bg bg-secondary-bg dark:text-white text-zinc-700 border border-transparent rounded-md px-4 py-2 duration-200 hover:dark:border-zinc-700 hover:border-zinc-200"
                  >
                    <BiLogoGithub aria-hidden="true" />
                    GitHub
                  </a>
                ) : (
                  <span className="flex items-center gap-x-2 dark:bg-primary-bg bg-secondary-bg text-zinc-500 border border-transparent rounded-md px-4 py-2 opacity-80">
                    <BiLogoGithub aria-hidden="true" />
                    No public repo
                  </span>
                )}
              </div>
            </header>

            <section aria-labelledby="project-summary" className="mb-8">
              <h2
                id="project-summary"
                className="font-incognito text-2xl font-semibold tracking-tight mb-4"
              >
                What is {project.name}?
              </h2>
              <p className="text-lg dark:text-zinc-300 text-zinc-700 leading-relaxed">
                {description}
              </p>
            </section>

            <section aria-labelledby="project-facts" className="mb-8">
              <h2
                id="project-facts"
                className="font-incognito text-2xl font-semibold tracking-tight mb-4"
              >
                What are the key facts about {project.name}?
              </h2>
              <dl className="grid sm:grid-cols-2 gap-4">
                <div className="dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 rounded-lg p-4">
                  <dt className="text-sm text-zinc-500 mb-1">Role</dt>
                  <dd>{facts?.role ?? "Project creator"}</dd>
                </div>
                <div className="dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 rounded-lg p-4">
                  <dt className="text-sm text-zinc-500 mb-1">Timeline</dt>
                  <dd>
                    {project._createdAt ? (
                      <time dateTime={project._createdAt}>
                        Published {formatDate(project._createdAt)}
                      </time>
                    ) : (
                      "Publication date not available"
                    )}
                    {project._updatedAt ? (
                      <span className="block text-sm text-zinc-500 mt-1">
                        Updated{" "}
                        <time dateTime={project._updatedAt}>
                          {formatDate(project._updatedAt)}
                        </time>
                      </span>
                    ) : null}
                  </dd>
                </div>
                <div className="dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 rounded-lg p-4">
                  <dt className="text-sm text-zinc-500 mb-1">Stack</dt>
                  <dd>
                    {facts?.stack.length
                      ? facts.stack.join(", ")
                      : "Stack details are not publicly documented."}
                  </dd>
                </div>
                <div className="dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 rounded-lg p-4">
                  <dt className="text-sm text-zinc-500 mb-1">Key outcome</dt>
                  <dd>
                    {facts?.outcome ??
                      "A published software project by Sumeet Vishwakarma."}
                  </dd>
                </div>
              </dl>
            </section>

            <div className="relative w-full h-40 pt-[52.5%]">
              <Image
                className="rounded-xl border dark:border-zinc-800 border-zinc-100 object-cover"
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                src={project.coverImage?.image ?? fallbackImage}
                alt={project.coverImage?.alt ?? `${project.name} cover image`}
                quality={80}
                placeholder={project.coverImage?.lqip ? "blur" : "empty"}
                blurDataURL={project.coverImage?.lqip || ""}
              />
            </div>

            <section aria-labelledby="project-details" className="mt-8">
              <h2
                id="project-details"
                className="font-incognito text-3xl font-semibold tracking-tight mb-4"
              >
                How {project.name} works
              </h2>
              <div className="dark:text-zinc-400 text-zinc-600 leading-relaxed">
                <PortableText
                  value={project.description}
                  components={CustomPortableText}
                />
              </div>
            </section>

            <nav
              aria-label="Related pages"
              className="mt-12 pt-8 border-t dark:border-zinc-800 border-zinc-200 flex flex-wrap gap-x-6 gap-y-3"
            >
              <Link href="/projects" className="hover:text-primary-color underline">
                More projects
              </Link>
              <Link href="/blog" className="hover:text-primary-color underline">
                Read AI engineering articles
              </Link>
              <Link href="/about" className="hover:text-primary-color underline">
                About Sumeet Vishwakarma
              </Link>
              <Link href="/contact" className="hover:text-primary-color underline">
                Contact Sumeet
              </Link>
            </nav>
          </div>
        </Slide>
      </article>
    </main>
  );
}
