import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // jsdom covers both DOM theme tests and pure node unit tests
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
