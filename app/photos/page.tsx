import { Slide } from "../animation/Slide";
import Image from "next/image";
import PageHeading from "@/app/components/shared/PageHeading";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  collectionPageSchema,
  schemaGraph,
} from "@/lib/schema";
import JsonLd from "@/app/components/shared/JsonLd";

const images = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1585618256754-241cfe4e8113?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=100",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1585619203238-70e7631cc672?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwcm9maWxlLXBhZ2V8OXx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1585619443911-c2bb23fb2a49?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
  },
];

export const metadata = buildMetadata({
  title: "Guitar & Photography Moments Gallery | Sumeet Vishwakarma",
  description:
    "Explore photos by Sumeet Vishwakarma, a Mumbai-based AI Full-Stack Software Engineer. This gallery currently features candid moments with a guitar.",
  path: "/photos",
});

export default function Photos() {
  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6 lg:mt-32 mt-20">
      <JsonLd
        data={schemaGraph(
          collectionPageSchema({
            path: "/photos",
            name: "Photos by Sumeet Vishwakarma",
            description:
              "A small collection of photographs featuring guitar moments.",
            items: [],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Photos", path: "/photos" },
          ]),
        )}
      />
      <PageHeading
        title="Photos"
        description="Sumeet Vishwakarma’s photo gallery currently features a small collection of guitar moments. This page is intentionally lightweight while the gallery is being expanded; visit again for new photographs from the Mumbai-based AI engineer and full-stack product builder."
      />
      <figure className="my-6">
        <Slide delay={0.12} className="flex flex-wrap gap-2">
          {images.map((image) => (
            <Image
              key={image.id}
              src={image.src}
              alt={`Sumeet Vishwakarma playing guitar — photo ${image.id}`}
              width={350}
              height={800}
              quality={80}
              sizes="(min-width: 768px) 350px, 100vw"
              loading="lazy"
              className="dark:bg-primary-bg bg-secondary-bg"
            />
          ))}
        </Slide>
      </figure>
    </main>
  );
}
