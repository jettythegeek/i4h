import { defineLive } from "next-sanity/live";
import { sanityClient } from "./client";

const token = process.env.SANITY_API_READ_TOKEN || false;

export const { sanityFetch, SanityLive } = defineLive({
  client: sanityClient,
  serverToken: token,
  // Never expose the temporary Editor token to the browser. Presentation uses
  // the authenticated Studio session for draft updates.
  browserToken: false,
});
