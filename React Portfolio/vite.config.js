/* global process */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

// Preloads the hero image and heading fonts, and inlines the small CSS
// bundle so the first paint is not held up by extra render-blocking requests.
function htmlPerf() {
  return {
    name: "html-perf",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const assets = Object.values(ctx.bundle);
        const base = (process.env.VITE_BASE || "/").endsWith("/")
          ? process.env.VITE_BASE || "/"
          : `${process.env.VITE_BASE}/`;
        const href = (file) => `${base}${String(file).replace(/^\//, "")}`;
        const findFile = (re) => {
          const hit = assets.find((a) => a.fileName && re.test(a.fileName) && a.type === "asset");
          return hit ? hit.fileName : null;
        };

        let out = html;
        const tags = [];
        const hero = findFile(/me-hero.*\.(webp|avif|jpe?g)$/);
        if (hero) {
          const type = hero.endsWith(".webp")
            ? "image/webp"
            : hero.endsWith(".avif")
              ? "image/avif"
              : "image/jpeg";
          tags.push(
            `    <link rel="preload" as="image" href="${href(hero)}" type="${type}" fetchpriority="high" />`,
          );
        }
        const inter = findFile(/inter-latin.*\.woff2$/);
        const playfair = findFile(/playfair-latin.*\.woff2$/);
        if (inter) {
          tags.push(`    <link rel="preload" as="font" href="${href(inter)}" type="font/woff2" crossorigin />`);
        }
        if (playfair) {
          tags.push(`    <link rel="preload" as="font" href="${href(playfair)}" type="font/woff2" crossorigin />`);
        }
        if (tags.length) {
          out = out.replace("</title>", `</title>\n${tags.join("\n")}`);
        }

        const cssAsset = assets.find((a) => a.type === "asset" && a.fileName && a.fileName.endsWith(".css"));
        if (cssAsset && typeof cssAsset.source === "string") {
          const css = cssAsset.source.replace(/<\/style/gi, "<\\/style");
          out = out.replace(
            /<link rel="stylesheet"[^>]*href="[^"]*\.css"[^>]*>/,
            `<style>${css}</style>`,
          );
        }
        return out;
      },
    },
  };
}

// Copies index.html to 404.html after build so GitHub Pages can fall back
// on paths like /aboutme. The app uses BrowserRouter (createBrowserRouter).
function spaFallback() {
  return {
    name: "spa-github-pages-fallback",
    closeBundle() {
      const index = resolve("dist/index.html");
      if (existsSync(index)) {
        copyFileSync(index, resolve("dist/404.html"));
      }
    },
  };
}

// Default base is "/" for the custom domain (alexsf.dev) and local preview.
// Override with VITE_BASE if needed.
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react(), htmlPerf(), spaFallback()],
  server: {
    port: 3000,
    open: true,
  },
});
