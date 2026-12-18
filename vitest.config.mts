import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["features/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["features/**/*.validation.ts"],
      reporter: ["text", "html"],
    },
  },
});
