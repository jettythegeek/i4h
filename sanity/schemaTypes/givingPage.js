import { defineArrayMember, defineField, defineType } from "sanity";

export const givingPageType = defineType({
  name: "givingPage",
  title: "Giving page",
  type: "document",
  fields: [
    defineField({ name: "key", title: "Page key", type: "string", readOnly: true, validation: rule => rule.required() }),
    defineField({ name: "kicker", title: "Hero label", type: "string" }),
    defineField({ name: "title", title: "Hero heading", type: "string", validation: rule => rule.required() }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
    defineField({ name: "points", title: "Hero points", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "cards", title: "Benefit cards", type: "array", of: [defineArrayMember({ type: "object", name: "givingCard", fields: [defineField({ name: "title", title: "Heading", type: "string" }), defineField({ name: "text", title: "Text", type: "text", rows: 4 })] })] }),
    defineField({ name: "backLabel", title: "Back-link label", type: "string" }),
    defineField({ name: "contactLabel", title: "Contact label", type: "string" }),
    defineField({ name: "contactTitle", title: "Contact heading", type: "string" }),
    defineField({ name: "contactButton", title: "Contact button", type: "siteLink" }),
  ],
  preview: { select: { title: "title", subtitle: "key" } },
});
