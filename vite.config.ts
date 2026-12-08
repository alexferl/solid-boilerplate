import path from "node:path"

import solid from "@solidjs/vite-plugin"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [solid()],

  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./"),
    },
  },

  build: {
    target: "es2023",
  },

  server: {
    open: "/",
  },

  test: {
    environment: "jsdom",
    setupFiles: ["./test/setup.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html", "lcov"],
      reportsDirectory: "./coverage",
      exclude: ["tests/**", "examples/**", "docs/**", "*.config.ts", "**/*.test.ts", "**/*.test.tsx", "coverage/**"],
    },
  },
})
