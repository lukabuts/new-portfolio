// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// Old multi-page routes now live as sections on the home page.
const redirects = {
  "/projects": "/#work",
  "/experience": "/#experience",
  "/about": "/#about",
  "/contact": "/#contact",
};

// https://astro.build/config
export default defineConfig({
  site: "https://lukabuts.site",
  trailingSlash: "ignore",
  redirects,
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) => !Object.keys(redirects).some((r) => new URL(page).pathname.startsWith(r)),
    }),
  ],
});
