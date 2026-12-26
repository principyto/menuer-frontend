import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    globals: true,
    environment: "node",
    env: { VITE_API_URL: "http://localhost:3333" },
    coverage: {
      provider: "v8",
      include: [
        "app/schemas/**",
        "app/lib/**",
        "app/services/**",
        "app/guards/**",
        "app/routes/auth/**",
      ],
      exclude: ["**/*.d.ts", "**/index.ts", "**/+types/**", "**/*.md"],
    },
  },
});
