import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://jeremysanchezdev.github.io",
  base: "/my-portfolio",
  trailingSlash: "always",
  i18n: { locales: ["es", "en"], defaultLocale: "es", routing: { prefixDefaultLocale: false } },
  build: { inlineStylesheets: "always" },
});
