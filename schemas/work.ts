import { BiBriefcase } from "react-icons/bi";
import { defineArrayMember, defineField, defineType } from "sanity";

const work = defineType({
  name: "caseStudy",
  title: "Case Study",
  type: "document",
  icon: BiBriefcase,
  fields: [
    defineField({
      name: "title",
      title: "Case study title",
      type: "string",
      validation: (rule) => rule.required().max(100),
    }),
    defineField({
      name: "slug",
      title: "URL slug",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Kind of work",
      type: "string",
      options: {
        list: [
          { title: "Product", value: "Product" },
          { title: "Company work", value: "Company work" },
          { title: "Regulatory readiness", value: "Regulatory readiness" },
          { title: "Audit readiness", value: "Audit readiness" },
          { title: "Submission readiness", value: "Submission readiness" },
          { title: "Open source", value: "Open source" },
          { title: "System or platform", value: "System or platform" },
          { title: "Research or technical work", value: "Research or technical work" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "organization",
      title: "Company or organization (optional)",
      type: "string",
    }),
    defineField({
      name: "companyUrl",
      title: "Organization or product website",
      type: "url",
    }),
    defineField({
      name: "projectUrl",
      title: "Demo or product URL",
      type: "url",
    }),
    defineField({
      name: "role",
      title: "Your role (optional)",
      type: "string",
    }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "startDate", title: "Start date", type: "date" }),
    defineField({ name: "endDate", title: "End date", type: "date" }),
    defineField({
      name: "summary",
      title: "Short summary",
      type: "text",
      rows: 3,
      description: "A direct, factual 1–2 sentence overview for the work card and page intro.",
      validation: (rule) => rule.required().max(240),
    }),
    defineField({
      name: "challenge",
      title: "Problem or challenge (optional)",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "contribution",
      title: "What you built",
      type: "blockContent",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "architectureFlow",
      title: "Architecture flow",
      type: "array",
      description: "Add the real system stages in order. Use decision steps to explain branches without inventing outcomes.",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "Step title", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "kind",
              title: "Step type",
              type: "string",
              options: { list: ["Input", "Processing", "Decision", "Output"] },
              initialValue: "Processing",
            }),
            defineField({ name: "description", title: "What happens", type: "text", rows: 3 }),
          ],
          preview: { select: { title: "title", subtitle: "kind" } },
        }),
      ],
    }),
    defineField({
      name: "codeSnippets",
      title: "Code samples",
      type: "array",
      description: "Optional sanitized excerpts from real implementation code. Do not include secrets or client data.",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "Snippet title", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "language",
              title: "Language",
              type: "string",
              options: { list: ["python", "typescript", "tsx", "javascript", "json", "sql", "bash", "yaml"] },
              initialValue: "typescript",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "filename", title: "Filename", type: "string" }),
            defineField({ name: "context", title: "Why this snippet matters", type: "text", rows: 2 }),
            defineField({ name: "code", title: "Code", type: "text", rows: 12, validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "title", subtitle: "language" } },
        }),
      ],
    }),
    defineField({
      name: "stack",
      title: "Technologies",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "outcomes",
      title: "Outcomes",
      type: "array",
      of: [{ type: "string" }],
      description: "Use only outcomes you can verify. Leave empty if there are no public metrics.",
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "image",
      options: { hotspot: true, metadata: ["lqip"] },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({ name: "featured", title: "Feature near top of Case Studies", type: "boolean", initialValue: false }),
    defineField({ name: "isPublished", title: "Published", type: "boolean", initialValue: false }),
  ],
});

export default work;
