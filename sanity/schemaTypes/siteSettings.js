import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "siteTitle", title: "Site title", type: "string", validation: rule => rule.required() }),
    defineField({ name: "defaultDescription", title: "Default SEO description", type: "text", rows: 3 }),
    defineField({ name: "logo", title: "Logo", type: "image", options: { hotspot: true } }),
    defineField({ name: "navigation", title: "Main navigation", type: "array", of: [defineArrayMember({ type: "siteLink" })] }),
    defineField({ name: "donateLink", title: "Donate link", type: "siteLink" }),
    defineField({ name: "missionTitle", title: "Mission heading", type: "string" }),
    defineField({ name: "mission", title: "Mission statement", type: "text", rows: 5 }),
    defineField({ name: "charityNumber", title: "Charity registration number", type: "string" }),
    defineField({ name: "email", title: "Public email", type: "string" }),
    defineField({ name: "addresses", title: "Addresses", type: "array", of: [defineArrayMember({ type: "address" })] }),
    defineField({ name: "footerLinks", title: "Footer links", type: "array", of: [defineArrayMember({ type: "siteLink" })] }),
    defineField({ name: "copyright", title: "Copyright line", type: "string" }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
