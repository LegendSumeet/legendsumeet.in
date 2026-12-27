import Link from "next/link";
import { BiEnvelope } from "react-icons/bi";
import { sanityFetch } from "@/lib/sanity.client";
import { profileQuery } from "@/lib/sanity.query";
import type { ProfileType } from "@/types";
import { buildMetadata, siteConfig } from "@/lib/seo";
import {
  breadcrumbSchema,
  contactPageSchema,
  schemaGraph,
} from "@/lib/schema";
import JsonLd from "@/app/components/shared/JsonLd";
import PageHeading from "@/app/components/shared/PageHeading";

export const metadata = buildMetadata({
  title: "Contact Sumeet Vishwakarma | AI Full-Stack Engineer",
  description:
    "Contact Sumeet Vishwakarma, a Mumbai-based Founding Engineer and AI Full-Stack Software Engineer, by email, LinkedIn, GitHub, or X for AI and full-stack work.",
  path: "/contact",
});

export default async function Contact() {
  const profile: ProfileType = await sanityFetch({
    query: profileQuery,
    tags: ["profile"],
  });
  const email = profile?.email || siteConfig.email;

  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
      <JsonLd
        data={schemaGraph(
          contactPageSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        )}
      />
      <PageHeading
        title="Contact Sumeet Vishwakarma"
        description="Sumeet Vishwakarma is a Founding Engineer and AI Full-Stack Software Engineer based in Mumbai, Maharashtra, India. For professional inquiries about AI engineering, LLM systems, or full-stack product development, contact him by email or through his verified LinkedIn, GitHub, and X profiles."
      />

      <section
        aria-labelledby="contact-options"
        className="max-w-3xl border-y dark:border-zinc-800 border-zinc-200 divide-y dark:divide-zinc-800 divide-zinc-200"
      >
        <h2 id="contact-options" className="sr-only">
          Contact options
        </h2>
        <a
          href={`mailto:${email}`}
          className="flex items-center gap-x-3 py-6 text-lg hover:text-primary-color"
        >
          <BiEnvelope aria-hidden="true" />
          {email}
        </a>
        <a
          href={siteConfig.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="block py-6 hover:text-primary-color"
        >
          LinkedIn — linkedin.com/in/sumeetvishwakarma
        </a>
        <a
          href={siteConfig.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="block py-6 hover:text-primary-color"
        >
          GitHub — github.com/legendsumeet
        </a>
        <a
          href={siteConfig.social.x}
          target="_blank"
          rel="noopener noreferrer"
          className="block py-6 hover:text-primary-color"
        >
          X — @legendsumeet
        </a>
      </section>

      <nav aria-label="Related pages" className="mt-10 flex flex-wrap gap-4">
        <Link href="/about" className="hover:text-primary-color underline">
          About Sumeet Vishwakarma
        </Link>
        <Link href="/projects" className="hover:text-primary-color underline">
          View projects
        </Link>
        <Link href="/blog" className="hover:text-primary-color underline">
          Read AI engineering articles
        </Link>
      </nav>
    </main>
  );
}