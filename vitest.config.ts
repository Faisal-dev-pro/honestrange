import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // The physics engine is pure — a plain node environment is all it needs.
    environment: "node",
    include: ["lib/**/*.test.ts"],
  },
});
