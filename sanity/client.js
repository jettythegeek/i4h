import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? "https://www.christshandscentre.org" : "http://localhost:3000");

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  stega: { studioUrl: `${siteUrl}/studio` },
});
