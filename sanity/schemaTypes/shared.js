import { defineArrayMember, defineField, defineType } from "sanity";

export const seoType = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Page title", type: "string", validation: rule => rule.max(65) }),
    defineField({ name: "description", title: "Search description", type: "text", rows: 3, validation: rule => rule.max(165) }),
    defineField({ name: "image", title: "Social sharing image", type: "image", options: { hotspot: true } }),
  ],
});

export const linkType = defineType({
  name: "siteLink",
  title: "Link",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Label", type: "string", validation: rule => rule.required() }),
    defineField({ name: "href", title: "Destination", type: "string", validation: rule => rule.required() }),
  ],
});

export const richTextType = defineType({
  name: "richText",
  title: "Rich text",
  type: "array",
  of: [
    defineArrayMember({ type: "block" }),
    defineArrayMember({ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", type: "string", title: "Alternative text" })] }),
  ],
});

export const addressType = defineType({
  name: "address",
  title: "Address",
  type: "object",
  fields: [
    defineField({ name: "heading", type: "string", title: "Heading" }),
    defineField({ name: "lines", type: "array", title: "Address lines", of: [{ type: "string" }] }),
    defineField({ name: "phones", type: "array", title: "Phone numbers", of: [{ type: "string" }] }),
  ],
});
