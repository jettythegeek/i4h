"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { presentationTool } from "sanity/presentation";
import { schemaTypes } from "./sanity/schemaTypes";
import { apiVersion, dataset, projectId } from "./sanity/env";

export default defineConfig({
  name: "default",
  title: "Christ’s Hands Centre",
  projectId: projectId || "aaaaaaaa",
  dataset,
  basePath: "/studio",
  plugins: [
    structureTool(),
    presentationTool({
      previewUrl: {
        initial: process.env.SANITY_STUDIO_PREVIEW_URL || (process.env.NODE_ENV === "production" ? "https://www.christshandscentre.org" : "http://localhost:3000"),
        previewMode: {
          enable: "/api/draft-mode/enable",
          disable: "/api/draft-mode/disable",
        },
      },
      allowOrigins: ["http://localhost:*", "https://www.christshandscentre.org"],
      resolve: {
        mainDocuments: [
          { route: "/", type: "homePage" },
          { route: "/programs/:slug", filter: '_type == "program" && slug.current == $slug' },
          { route: "/blog/:slug", filter: '_type == "post" && slug.current == $slug' },
          { route: "/:slug", filter: '_type == "standardPage" && slug.current == $slug' },
        ],
      },
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  schema: { types: schemaTypes },
});
