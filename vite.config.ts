import react from "@vitejs/plugin-react";
import {
  defineConfig,
  loadEnv,
  type PreviewServer,
  type ViteDevServer,
} from "vite";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { projects as allProjects } from "./src/data/projects/index.ts";
import { features } from "./src/config/features.ts";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, process.cwd());
  const site = VITE_SITE_URL ? new URL(VITE_SITE_URL) : null;
  if (site) {
    if (site.username || site.password || site.search || site.hash)
      throw new Error(
        "Use a public site URL without credentials, query, or fragment",
      );
    if (!["http:", "https:"].includes(site.protocol))
      throw new Error("VITE_SITE_URL must use HTTP or HTTPS");
    if (!site.pathname.endsWith("/")) site.pathname += "/";
  }
  const projects = features.projects ? allProjects : [];
  const routes = ["", ...projects.map(({ id }) => "projects/" + id + "/")];

  async function writeSearchFiles(dir: string, base: string) {
    const robots = ["User-agent: *", "Allow: /"];
    if (site) {
      const entries = routes.map(
        (route) =>
          `  <url><loc>${escapeHtml(new URL(route, site).href)}</loc></url>`,
      );
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...entries,
        "</urlset>",
      ];
      await writeFile(path.join(dir, "sitemap.xml"), sitemap.join("\n") + "\n");
      if (base === "/")
        robots.push("Sitemap: " + new URL("sitemap.xml", site).href);
    }
    if (base === "/")
      await writeFile(path.join(dir, "robots.txt"), robots.join("\n") + "\n");
  }

  function renderPage(html: string, route: string) {
    const project = projects.find(
      (item) => route === "projects/" + item.id + "/",
    );
    const missing = !!route && !project;
    const title = project
      ? project.title + " | Pongpat Theramongkol"
      : "Page not found | Pongpat Theramongkol";
    const description =
      project?.summary ?? "The requested portfolio page could not be found.";
    if (route) {
      html = html
        .replace(
          /<title>.*?<\/title>/,
          () => "<title>" + escapeHtml(title) + "</title>",
        )
        .replace(
          /((?:name="description"|property="og:description")\s+content=")[^"]*"/g,
          (_, prefix) => prefix + escapeHtml(description) + '"',
        )
        .replace(
          /(property="og:title"\s+content=")[^"]*"/,
          (_, prefix) => prefix + escapeHtml(title) + '"',
        )
        .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
    }
    if (missing)
      return html.replace(
        "</head>",
        '<meta name="robots" content="noindex"></head>',
      );
    if (!site) return html;
    const image = escapeHtml(new URL("og-image.png", site).href);
    const url = escapeHtml(new URL(route, site).href);
    return html
      .replace(/content="[^"]*og-image\.png"/g, () => `content="${image}"`)
      .replace(
        "</head>",
        () =>
          `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"></head>`,
      );
  }

  const resumePath = path.resolve(
    import.meta.dirname,
    "src/assets/documents/resume.pdf",
  );

  function resumeRoutes(server: PreviewServer | ViteDevServer) {
    const download = server.config.base + "resume.pdf";
    server.middlewares.use(async (request, response, next) => {
      const pathname = request.url?.split("?")[0];
      if (!pathname || !/\/resume\.pdf$/i.test(pathname)) return next();

      response.setHeader("Cache-Control", "no-store");
      if (!features.resumeDownload || pathname !== download) {
        response.writeHead(404).end();
        return;
      }
      if (!("transformIndexHtml" in server)) return next();
      try {
        const pdf = await readFile(resumePath);
        response.writeHead(200, {
          "Content-Type": "application/pdf",
          "Content-Length": pdf.length,
        });
        response.end(pdf);
      } catch (error) {
        next(error);
      }
    });
  }

  function projectRoutes(server: PreviewServer | ViteDevServer) {
    const { base, root, build } = server.config;
    server.middlewares.use(async (request, response, next) => {
      if (
        !request.url ||
        !request.url.startsWith(base + "projects/") ||
        !request.headers.accept?.includes("text/html")
      )
        return next();
      const url = new URL(request.url, "http://localhost");
      if (/\.(?:jpg|jpeg|png|webp|avif|svg)$/i.test(url.pathname))
        return next();
      const route = url.pathname
        .slice(base.length)
        .replace(/\/index\.html$/, "/")
        .replace(/\/$/, "");
      if (projects.some((item) => route === "projects/" + item.id)) {
        if (
          !url.pathname.endsWith("/") &&
          !url.pathname.endsWith("/index.html")
        ) {
          response.writeHead(308, {
            Location: url.pathname + "/" + url.search,
          });
          response.end();
          return;
        }
        return next();
      }
      try {
        const html =
          "transformIndexHtml" in server
            ? await server.transformIndexHtml(
                "/404.html",
                await readFile(path.join(root, "index.html"), "utf8"),
              )
            : await readFile(
                path.resolve(root, build.outDir, "404.html"),
                "utf8",
              );
        response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        response.end(html);
      } catch (error) {
        next(error);
      }
    });
  }

  let basePath = "/";
  return {
    server: {
      fs: {
        // Keep Vite's default exclusions when adding the private source path.
        deny: [
          ".env",
          ".env.*",
          "*.{crt,pem,key,p12,pfx,cer,der}",
          ".npmrc",
          ".yarnrc.yml",
          "**/.git/**",
          "resume.pdf",
        ],
      },
    },
    plugins: [
      {
        name: "portfolio-resume",
        configureServer: resumeRoutes,
        configurePreviewServer: resumeRoutes,
        async writeBundle({ dir }) {
          if (dir && features.resumeDownload) {
            await copyFile(resumePath, path.join(dir, "resume.pdf"));
          }
        },
      },
      react(),
      tailwindcss(),
      {
        name: "portfolio-pages",
        configResolved(config) {
          basePath = config.base;
          if (config.command === "build" && site && site.pathname !== basePath)
            throw new Error("VITE_SITE_URL path must match the Vite base path");
        },
        configureServer: projectRoutes,
        configurePreviewServer: projectRoutes,
        transformIndexHtml(html, ctx) {
          if (!ctx.server) return html;
          const pathname = (ctx.originalUrl || ctx.path).split("?")[0];
          const route = (
            pathname.startsWith(ctx.server.config.base)
              ? pathname.slice(ctx.server.config.base.length)
              : pathname.slice(1)
          ).replace(/index\.html$/, "");
          return renderPage(
            html,
            route && !route.endsWith("/") ? route + "/" : route,
          );
        },
        async writeBundle({ dir }) {
          if (!dir) return;
          const html = await readFile(path.join(dir, "index.html"), "utf8");
          await writeSearchFiles(dir, basePath);
          for (const route of [...routes, "404.html"]) {
            const filename = path.join(
              dir,
              route === "404.html" ? route : route + "index.html",
            );
            await mkdir(path.dirname(filename), { recursive: true });
            await writeFile(filename, renderPage(html, route));
          }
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
