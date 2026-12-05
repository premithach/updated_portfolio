import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import process from "node:process";
import { portfolioPages } from "./src/constants/pages.js";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = (env.VITE_SITE_URL || "").replace(/\/$/, "");
  const ogImage = siteUrl ? `${siteUrl}/og.png` : "/og.png";

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "html-and-seo",
        transformIndexHtml(html) {
          const personSchema = siteUrl
            ? {
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Premitha Chennupati",
                jobTitle: "Frontend Engineer",
                url: siteUrl,
                email: "mailto:premithachennupati@gmail.com",
                sameAs: [
                  "https://github.com/premithach",
                  "https://www.linkedin.com/in/premitha/",
                ],
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Bengaluru",
                  addressCountry: "IN",
                },
              }
            : null;

          let out = html
            .replaceAll("__OG_IMAGE__", ogImage)
            .replaceAll("__CANONICAL__", siteUrl ? `${siteUrl}/` : "/");

          if (personSchema) {
            out = out.replace("__JSON_LD__", JSON.stringify(personSchema));
          } else {
            out = out.replace(
              /\s*<script type="application\/ld\+json" id="person-schema">__JSON_LD__<\/script>/,
              "",
            );
          }

          return out;
        },
        writeBundle() {
          const dist = resolve(process.cwd(), "dist");
          const homeHtml = readFileSync(join(dist, "index.html"), "utf8");
          for (const [path, label] of Object.entries(portfolioPages)) {
            const directory = join(dist, path);
            mkdirSync(directory, { recursive: true });
            const html = homeHtml
              .replaceAll("Premitha Chennupati — Frontend Engineer", `${label} | Premitha Chennupati`)
              .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${siteUrl}${path}" />`);
            writeFileSync(join(directory, "index.html"), html);
          }

          if (!siteUrl) return;

          const urls = [
            "/",
            ...Object.keys(portfolioPages),
            "/#skills",
            "/#about",
            "/#contact",
          ];

          const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (path) => `  <url>
    <loc>${siteUrl}${path === "/" ? "/" : path}</loc>
    <changefreq>monthly</changefreq>
    <priority>${path === "/" ? "1.0" : "0.8"}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

          writeFileSync(
            resolve(dist, "robots.txt"),
            `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
          );
          writeFileSync(resolve(dist, "sitemap.xml"), sitemap);
        },
      },
    ],
  };
});
