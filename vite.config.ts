import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import { profile as p } from "./config";
const url = p.domain.replace(/\/$/, "");
export default defineConfig({
  plugins: [
    tailwind(),
    {
      name: "seo",
      transformIndexHtml(html) {
        const person = {
          "@context": "https://schema.org",
          "@type": "Person",
          name: p.name,
          jobTitle: "Nutricionista",
          url: url || undefined,
          workLocation: p.confirmed ? p.cityState : undefined,
        };
        return html.replace(
          "</head>",
          (url
            ? '<link rel="canonical" href="' +
              url +
              '/"><meta property="og:url" content="' +
              url +
              '/"><meta property="og:image" content="' +
              url +
              (p.heroPhoto || "/mesa.webp") +
              '">'
            : '<meta name="robots" content="noindex">') +
            '<script type="application/ld+json">' +
            JSON.stringify(person) +
            "</script></head>",
        );
      },
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source:
            "User-agent: *\n" +
            (url
              ? "Allow: /\nSitemap: " + url + "/sitemap.xml"
              : "Disallow: /"),
        });
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source:
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
            (url ? "<url><loc>" + url + "/</loc></url>" : "") +
            "</urlset>",
        });
      },
    },
  ],
});
