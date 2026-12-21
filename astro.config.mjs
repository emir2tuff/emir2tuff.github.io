import { defineConfig } from "astro/config";

// When the repo is named <username>.github.io, leave `base` out.
// For any other repo name, set base: "/<repo-name>".
export default defineConfig({
  site: "https://USERNAME.github.io",
});
