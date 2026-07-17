import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // Mirror the tsconfig "@/*" → project-root alias so tests can import it.
    alias: {
      "@": fileURLToPath(new URL(".", import.meta.url)),
    },
  },
  test: {
    // The physics engine is pure — a plain node environment is all it needs.
    environment: "node",
    include: ["lib/**/*.test.ts"],
  },
});
