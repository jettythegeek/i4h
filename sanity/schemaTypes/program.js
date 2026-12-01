import { defineField, defineType } from "sanity";

export const programType = defineType({
  name: "program",
  title: "Program",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: rule => rule.required() }),
    defineField({ name: "slug", title: "URL", type: "slug", options: { source: "title" }, validation: rule => rule.required() }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
    defineField({ name: "image", title: "Hero image", type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Alternative text", type: "string" })] }),
    defineField({ name: "legacyImageUrl", title: "Current image path", type: "string", readOnly: true, hidden: ({ document }) => Boolean(document?.image) }),
    defineField({ name: "operatingSince", title: "Operating since", type: "string" }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3 }),
    defineField({ name: "kicker", title: "Introduction heading", type: "string" }),
    defineField({ name: "introduction", title: "Introduction", type: "text", rows: 5 }),
    defineField({ name: "objectives", title: "Program objectives", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "coverage", title: "What participants learn", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "features", title: "How training is delivered", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "outcomes", title: "Pathways after training", type: "array", of: [{ type: "string" }] }),
  ],
  preview: { select: { title: "title", subtitle: "slug.current", media: "image" } },
});
