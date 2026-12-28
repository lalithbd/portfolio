// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // SITE_URL and BASE_PATH are set by the GitHub Pages deploy workflow based on
  // the repository name (user site vs project site). Defaults work for local dev.
  site: process.env.SITE_URL ?? "https://lalithbd.github.io",
  base: process.env.BASE_PATH ?? "/",
  integrations: [tailwind(), sitemap()],
  vite: {
    resolve: {
      alias: {
        "@": "/src",
        "@components": "/src/components",
      },
    },
  },
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
  server: {
    host: true,
    port: 4321,
  },
});
