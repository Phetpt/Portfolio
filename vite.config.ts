import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, process.cwd());
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "portfolio-public-urls",
        transformIndexHtml(html) {
          if (!VITE_SITE_URL) return html;
          const site = new URL(VITE_SITE_URL);
          if (!["http:", "https:"].includes(site.protocol))
            throw new Error("VITE_SITE_URL must use HTTP or HTTPS");
          if (!site.pathname.endsWith("/")) site.pathname += "/";
          const image = new URL("og-image.png", site).href;
          return {
            html: html.replace(
              /(content=")[^"]*og-image\.png"/g,
              `$1${image}"`,
            ),
            tags: [
              {
                tag: "link",
                attrs: { rel: "canonical", href: site.href },
                injectTo: "head",
              },
              {
                tag: "meta",
                attrs: { property: "og:url", content: site.href },
                injectTo: "head",
              },
            ],
          };
        },
      },
    ],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
  };
});
