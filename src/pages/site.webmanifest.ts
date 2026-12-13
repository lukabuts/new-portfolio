import type { APIRoute } from "astro";
import { person } from "../data/profile";

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: person.name,
      short_name: person.firstName,
      start_url: "/",
      display: "browser",
      background_color: "#fafaf9",
      theme_color: "#1d4ed8",
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    }),
    { headers: { "Content-Type": "application/manifest+json" } },
  );
