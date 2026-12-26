import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"
import starlight from "@astrojs/starlight"
import hagilight from "@hagicode/hagilight-starlight"
import { hagilight as hagilightDiscovery } from "@hagicode/hagilight/integration"
import { locales as hagilightLocales } from "@hagicode/hagilight-starlight/locales"
import { THEME_CLASS_SYNC_SCRIPT } from "./src/lib/theme-class-sync.mjs"

export default defineConfig({
  site: "https://openspec.hagicode.com",
  base: "/",
  integrations: [
    starlight({
      // hagilight-starlight 0.25.0 no longer injects a default logo; keep the HagiCode icon explicitly.
      logo: { src: "@hagicode/hagilight-core/logo.png", alt: "HagiCode" },
      title: "OpenSpec Docs",
      description: "OpenSpec documentation",
      defaultLocale: "en-US",
      locales: Object.fromEntries(Object.values(hagilightLocales).map((locale) => [locale.lang, locale])),
      components: {
        MarkdownContent: "./src/components/EnglishFallbackMarkdownContent.astro",
        PageTitle: "./src/components/EnglishFallbackPageTitle.astro",
      },
      customCss: ["./src/styles/site.css"],
      // Sets the `dark` class on <html> for @hagicode/ui tokens; runs before the stylesheets load.
      head: [{ tag: "script", content: THEME_CLASS_SYNC_SCRIPT }],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/HagiCode-org/openspec-docs",
        },
      ],
      plugins: [
        hagilight({
          links: {
            siteId: "openspec-docs",
            siteUrl: "https://openspec.hagicode.com/",
          },
          seo: {
            title: "OpenSpec Docs",
            description: "OpenSpec documentation",
            organization: { name: "HagiCode", url: "https://www.hagicode.com/" },
          },
          aiDisclosures: {
            isAITranslation: true,
            sourceLocale: "en-US",
          },
          contentComponents: {
            pageTitle: false,
            markdownContent: false,
          },
        }),
      ],
    }),
    sitemap(),
    hagilightDiscovery(),
  ],
})
