import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Fully static output: every page is prerendered to dist/<path>/index.html.
// trailingSlash "always" + build.format "directory" keep the generated files,
// the internal links and the canonical URLs on the same /path/ form.
export default defineConfig({
  site: "https://compulsorydances.com",
  output: "static",
  // Static assets live in client/public (the images were already there in the
  // Manus repo, so the static-site branch reuses them without re-uploading binaries).
  publicDir: "./client/public",
  trailingSlash: "always",
  build: { format: "directory" },
  vite: { plugins: [tailwindcss()] },
});
