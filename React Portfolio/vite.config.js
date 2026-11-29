/* global process */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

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
  plugins: [react(), spaFallback()],
  server: {
    port: 3000,
    open: true,
  },
});
