import { defineField, defineType } from "sanity";

export const standardPageType = defineType({
  name: "standardPage",
  title: "Site page",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Admin title", type: "string", validation: rule => rule.required() }),
    defineField({ name: "slug", title: "URL", type: "slug", options: { source: "title" }, validation: rule => rule.required() }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
    defineField({ name: "eyebrow", title: "Hero label", type: "string" }),
    defineField({ name: "heroTitle", title: "Hero heading", type: "string", validation: rule => rule.required() }),
    defineField({ name: "heroText", title: "Hero introduction", type: "text", rows: 4 }),
    defineField({ name: "heroImage", title: "Hero image", type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Alternative text", type: "string" })] }),
    defineField({ name: "legacyImageUrl", title: "Current image path", type: "string", readOnly: true, hidden: ({ document }) => Boolean(document?.heroImage) }),
    defineField({ name: "body", title: "Page content", type: "richText" }),
    defineField({
      name: "pageCopy",
      title: "Page sections",
      description: "Fixed-layout headings, paragraphs, card titles, and labels used throughout this page.",
      type: "array",
      of: [{
        type: "object",
        name: "copyField",
        fields: [
          defineField({ name: "key", title: "Field identifier", type: "string", readOnly: true }),
          defineField({ name: "label", title: "Admin label", type: "string", readOnly: true }),
          defineField({ name: "value", title: "Content", type: "text", rows: 4 }),
        ],
        preview: { select: { title: "label", subtitle: "value" } },
      }],
    }),
  ],
  preview: { select: { title: "title", subtitle: "slug.current" } },
});
