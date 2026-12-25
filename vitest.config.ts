import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Separate from vite.config.ts: unit tests don't need the Start, Netlify or
// Tailwind plugins.
export default defineConfig({
	resolve: { tsconfigPaths: true },
	plugins: [viteReact()],
	test: { environment: "jsdom", include: ["src/**/*.test.{ts,tsx}"] },
});
