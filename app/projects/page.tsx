import Image from "next/image";
import Link from "next/link";
import { projectsQuery } from "@/lib/sanity.query";
import type { ProjectType } from "@/types";
import EmptyState from "../components/shared/EmptyState";
import { Slide } from "../animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import PageHeading from "../components/shared/PageHeading";
import JsonLd from "../components/shared/JsonLd";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  collectionPageSchema,
  schemaGraph,
} from "@/lib/schema";

export const metadata = buildMetadata({
  title: "AI & Full-Stack Project Portfolio | Sumeet Vishwakarma",
  description:
    "Explore AI and full-stack projects by Sumeet Vishwakarma, including RawLens and SearchGPT, with verified architecture, technology, and project links.",
  path: "/projects",
});

export default async function Project() {
  const projects: ProjectType[] = await sanityFetch({
    query: projectsQuery,
    tags: ["project"],
  });

  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
      <JsonLd
        data={schemaGraph(
          collectionPageSchema({
            path: "/projects",
            name: "Projects by Sumeet Vishwakarma",
            description:
              "AI and full-stack software projects by Sumeet Vishwakarma.",
            items: projects.map((project) => ({
              name: project.name,
              path: `/projects/${project.slug}`,
            })),
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
        )}
      />
      <PageHeading
        title="Projects"
        description="Sumeet Vishwakarma is a Mumbai-based Founding Engineer building AI and full-stack products. Explore selected work including RawLens and SearchGPT, with project details, architecture, and available links."
      />

      <Slide delay={0.1}>
        {projects.length > 0 ? (
          <section className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 mb-12">
            {projects.map((project) => (
              <Link
                href={`/projects/${project.slug}`}
                key={project._id}
                className="flex items-center gap-x-4 dark:bg-primary-bg bg-zinc-50 border border-transparent dark:hover:border-zinc-700 hover:border-zinc-200 p-4 rounded-lg"
              >
                {project.logo ? (
                  <Image
                    src={project.logo}
                    width={60}
                    height={60}
                    alt={`${project.name} project logo`}
                    className="dark:bg-zinc-800 bg-zinc-100 rounded-md p-2"
                  />
                ) : (
                  <div className="dark:bg-primary-bg bg-zinc-50 border border-transparent dark:hover:border-zinc-700 hover:border-zinc-200 p-2 rounded-lg text-3xl">
                    🪴
                  </div>
                )}
                <div>
                  <h2 className="text-lg tracking-wide mb-1">{project.name}</h2>
                  <div className="text-sm dark:text-zinc-400 text-zinc-600">
                    {project.tagline}
                  </div>
                </div>
              </Link>
            ))}
          </section>
        ) : (
          <EmptyState value="Projects" />
        )}
      </Slide>
    </main>
  );
}
