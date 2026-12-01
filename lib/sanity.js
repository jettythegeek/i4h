import { createClient, defineQuery } from "next-sanity";
import { posts as fallbackPosts } from "@/data/site";
import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";
import { sanityFetch } from "@/sanity/live";

const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true })
  : null;

const postsQuery = defineQuery(`*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  _id, title, "slug": slug.current, excerpt, publishedAt, author, categories,
  "image": mainImage.asset->url, "imageAlt": mainImage.alt
}`);

const postQuery = defineQuery(`*[_type == "post" && slug.current == $slug][0] {
  _id, title, "slug": slug.current, excerpt, publishedAt, author, categories,
  body[]{..., _type == "image" => {..., "asset": asset->{url}}},
  "image": mainImage.asset->url, "imageAlt": mainImage.alt
}`);

const slugsQuery = defineQuery(`*[_type == "post" && defined(slug.current)]{"slug": slug.current}`);
const homePageQuery = defineQuery(`*[_type == "homePage"][0] {
  _id, seo, heroTitle, heroText,
  "heroImage": heroImage.asset->url, "heroImageAlt": heroImage.alt,
  heroCardTitle, heroCardText, heroCardLink,
  impactTitle, stats, approachTitle, approachText, approachItems,
  whoTitle, whoBody, whoLink, "whoImage": whoImage.asset->url, "whoImageAlt": whoImage.alt,
  workTitle, workBody, workLink, "workImage": workImage.asset->url, "workImageAlt": workImage.alt,
  fundingEyebrow, fundingTitle, fundingText, fundingLink,
  accountabilityTitle, accountabilityText,
  "accountabilityImage": accountabilityImage.asset->url, "accountabilityImageAlt": accountabilityImage.alt,
  accountabilityLink, storiesTitle, storiesLink
}`);
const programsQuery = defineQuery(`*[_type == "program" && defined(slug.current)] | order(title asc) {
  _id, title, "slug": slug.current, "image": coalesce(image.asset->url, legacyImageUrl),
  "imageAlt": coalesce(image.alt, title + " participants at Christ’s Hands Centre"),
  "since": operatingSince, "text": summary, kicker, introduction, objectives, coverage, features, outcomes, seo
}`);
const programQuery = defineQuery(`*[_type == "program" && slug.current == $slug][0] {
  _id, title, "slug": slug.current, "image": coalesce(image.asset->url, legacyImageUrl),
  "imageAlt": coalesce(image.alt, title + " participants at Christ’s Hands Centre"),
  "since": operatingSince, "text": summary, kicker, introduction, objectives, coverage, features, outcomes, seo
}`);
const siteSettingsQuery = defineQuery(`*[_type == "siteSettings"][0] {
  _id, siteTitle, defaultDescription, "logo": logo.asset->url, navigation, donateLink,
  missionTitle, mission, charityNumber, email, addresses, footerLinks, copyright
}`);
const standardPageQuery = defineQuery(`*[_type == "standardPage" && slug.current == $slug][0] {
  _id, title, "slug": slug.current, seo, eyebrow, heroTitle, heroText,
  "heroImage": coalesce(heroImage.asset->url, legacyImageUrl),
  "heroImageAlt": coalesce(heroImage.alt, heroTitle + " — Christ’s Hands Centre"), body, pageCopy
}`);
const givingPageQuery = defineQuery(`*[_type == "givingPage" && key == $key][0] {
  _id, key, kicker, title, seo, points, cards, backLabel, contactLabel, contactTitle, contactButton
}`);

export async function getHomePage() {
  if (!isSanityConfigured) return null;
  try {
    const { data } = await sanityFetch({ query: homePageQuery, tags: ["homePage"] });
    return data;
  } catch (error) {
    console.error("Unable to load the Sanity home page; using local content.", error);
    return null;
  }
}

export async function getPrograms() {
  if (!isSanityConfigured) return [];
  try {
    const { data } = await sanityFetch({ query: programsQuery, tags: ["program"] });
    return data || [];
  } catch (error) {
    console.error("Unable to load Sanity programs.", error);
    return [];
  }
}

export async function getProgram(slug) {
  if (!isSanityConfigured) return null;
  try {
    const { data } = await sanityFetch({ query: programQuery, params: { slug }, tags: ["program", `program:${slug}`] });
    return data;
  } catch (error) {
    console.error(`Unable to load Sanity program "${slug}".`, error);
    return null;
  }
}

export async function getSiteSettings() {
  if (!isSanityConfigured) return null;
  try {
    const { data } = await sanityFetch({ query: siteSettingsQuery, tags: ["siteSettings"] });
    return data;
  } catch (error) {
    console.error("Unable to load Sanity site settings.", error);
    return null;
  }
}

export async function getStandardPage(slug) {
  if (!isSanityConfigured) return null;
  try {
    const { data } = await sanityFetch({ query: standardPageQuery, params: { slug }, tags: ["standardPage", `standardPage:${slug}`] });
    return data;
  } catch (error) {
    console.error(`Unable to load Sanity page "${slug}".`, error);
    return null;
  }
}

export async function getGivingPage(key) {
  if (!isSanityConfigured) return null;
  try {
    const { data } = await sanityFetch({ query: givingPageQuery, params: { key }, tags: ["givingPage", `givingPage:${key}`] });
    return data;
  } catch (error) {
    console.error(`Unable to load Sanity giving page "${key}".`, error);
    return null;
  }
}
const fallbackImage = "/images/chs/home-work.jpeg";
const testPostPattern = /testing[\s_-]+sanity|hello[\s_-]+world|test[\s_-]+entry/i;

function isTestPost(post) {
  return testPostPattern.test(`${post?.title || ""} ${post?.excerpt || ""}`);
}

function mergePublishedPosts(posts) {
  const published = posts.filter((post) => !isTestPost(post)).map(formatPost);
  const existingSlugs = new Set(published.map((post) => post.slug));
  return [
    ...published,
    ...fallbackPosts.filter((post) => !existingSlugs.has(post.slug)),
  ];
}

function formatPost(post) {
  return {
    ...post,
    author: post.author || "Admin",
    image: post.image || fallbackImage,
    imageAlt: post.imageAlt || post.title,
    date: post.publishedAt
      ? new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(post.publishedAt))
      : "",
  };
}

export async function getPosts() {
  if (!client) return fallbackPosts;
  try {
    const posts = await client.fetch(postsQuery, {}, { next: { revalidate: 60, tags: ["post"] } });
    return mergePublishedPosts(posts);
  } catch (error) {
    console.error("Unable to load Sanity posts; using local fallback.", error);
    return fallbackPosts;
  }
}

export async function getPost(slug) {
  let normalizedSlug = slug;
  try {
    normalizedSlug = decodeURIComponent(slug);
  } catch {
    // Keep the original value if a malformed escape sequence reaches the route.
  }

  if (testPostPattern.test(normalizedSlug)) return null;
  if (!client) return fallbackPosts.find(post => post.slug === normalizedSlug) || null;
  try {
    const post = await client.fetch(postQuery, { slug: normalizedSlug }, { next: { revalidate: 60, tags: ["post", `post:${normalizedSlug}`] } });
    return post && !isTestPost(post) ? formatPost(post) : fallbackPosts.find(item => item.slug === normalizedSlug) || null;
  } catch (error) {
    console.error(`Unable to load Sanity post "${normalizedSlug}"; using local fallback.`, error);
    return fallbackPosts.find(post => post.slug === normalizedSlug) || null;
  }
}

export async function getPostSlugs() {
  if (!client) return fallbackPosts.map(({ slug }) => ({ slug }));
  try {
    const slugs = await client.fetch(slugsQuery, {}, { next: { revalidate: 60, tags: ["post"] } });
    const published = slugs.filter(({ slug }) => !testPostPattern.test(slug));
    const existing = new Set(published.map(({ slug }) => slug));
    return [...published, ...fallbackPosts.filter(({ slug }) => !existing.has(slug)).map(({ slug }) => ({ slug }))];
  } catch {
    return fallbackPosts.map(({ slug }) => ({ slug }));
  }
}
