import { BiImage } from "react-icons/bi";
import { defineField } from "sanity";

const photo = {
  name: "photo",
  title: "Photo",
  type: "document",
  icon: BiImage,
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "image",
      title: "Photo",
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
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "text",
      rows: 2,
      validation: (rule) => rule.max(180),
    }),
    defineField({
      name: "date",
      title: "Date taken",
      type: "date",
    }),
  ],
};

export default photo;
