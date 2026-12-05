import { defineConfig } from "vite-plus"

export default defineConfig({
  fmt: {
    semi: false,
    printWidth: 200,
    ignorePatterns: [
      "**/*.md",
      "**/*.mdx",
      "**/*.json",
      "**/*.jsonc",
      "**/*.toml",
      "**/*.yaml",
      "**/*.yml",
      "**/*.html",
      "pnpm-lock.yaml",
      "upstream/**",
      "dist/**",
      ".astro/**",
      "src/content/docs/en-US/**",
      "public/en-US/**",
    ],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
    ignorePatterns: ["upstream/**", "dist/**", ".astro/**", "src/content/docs/en-US/**", "public/en-US/**"],
  },
})
