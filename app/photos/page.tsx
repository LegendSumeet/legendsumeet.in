import { Slide } from "../animation/Slide";
import Image from "next/image";
import PageHeading from "@/app/components/shared/PageHeading";
import EmptyState from "@/app/components/shared/EmptyState";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  collectionPageSchema,
  schemaGraph,
} from "@/lib/schema";
import JsonLd from "@/app/components/shared/JsonLd";
import { photosQuery } from "@/lib/sanity.query";
import { sanityFetch } from "@/lib/sanity.client";
import type { PhotoType } from "@/types";
import { BiImage } from "react-icons/bi";

export const metadata = buildMetadata({
  title: "Photo Gallery by Sumeet Vishwakarma | Mumbai, India",
  description:
    "Browse a personal photo gallery curated by Sumeet Vishwakarma, a Mumbai-based Founding Engineer, with selected moments, places, and interests from his life.",
  path: "/photos",
});

export default async function Photos() {
  const photos: PhotoType[] = await sanityFetch({
    query: photosQuery,
    tags: ["photo"],
  });

  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6 lg:mt-32 mt-20">
      <JsonLd
        data={schemaGraph(
          collectionPageSchema({
            path: "/photos",
            name: "Photos by Sumeet Vishwakarma",
            description: "Photos and personal moments shared by Sumeet Vishwakarma.",
            items: photos.map((photo) => ({
              name: photo.title,
              path: "/photos",
            })),
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Photos", path: "/photos" },
          ]),
        )}
      />
      <PageHeading
        title="Photos"
        description="A personal photo gallery from Sumeet Vishwakarma, a Mumbai-based Founding Engineer. Browse moments, places, and interests selected and captioned by Sumeet."
      />
      {photos.length > 0 ? (
        <section
          aria-label="Photo gallery"
          className="my-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {photos.map((photo, index) => (
            <Slide key={photo._id} delay={0.08 + (index % 3) * 0.04}>
              <figure className="overflow-hidden rounded-xl border dark:border-zinc-800 border-zinc-200 dark:bg-primary-bg/50 bg-white/70">
                <div className="relative aspect-[4/5] overflow-hidden dark:bg-zinc-800 bg-zinc-100">
                  <Image
                    src={photo.image}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    quality={85}
                    className="object-cover transition-transform duration-500 hover:scale-[1.025]"
                    placeholder={photo.lqip ? "blur" : "empty"}
                    blurDataURL={photo.lqip || undefined}
                  />
                </div>
                {photo.caption || photo.date ? (
                  <figcaption className="p-4">
                    {photo.caption ? (
                      <p className="text-sm leading-6 dark:text-zinc-300 text-zinc-700">
                        {photo.caption}
                      </p>
                    ) : null}
                    {photo.date ? (
                      <time
                        dateTime={photo.date}
                        className="mt-2 block text-xs uppercase tracking-wider text-zinc-500"
                      >
                        {new Date(`${photo.date}T00:00:00`).toLocaleDateString("en", {
                          year: "numeric",
                          month: "short",
                        })}
                      </time>
                    ) : null}
                  </figcaption>
                ) : null}
              </figure>
            </Slide>
          ))}
        </section>
      ) : (
        <div className="my-10">
          <EmptyState
            icon={<BiImage aria-hidden="true" />}
            value="Photos"
            title="The gallery is being curated"
            message="Add photos in the Sanity Studio to share moments, places, and interests here. Each photo can include a caption and date."
          />
        </div>
      )}
    </main>
  );
}
