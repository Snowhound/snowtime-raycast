import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Days are the Mac's days, so the formatting tests run in a zone with a daylight saving
// change: Europe/Tallinn leaves summer time on 25 October 2026.
process.env.TZ = "Europe/Tallinn";

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    // Outside Raycast, @raycast/api is the stand-in in support/. @raycast/utils is inlined,
    // so its own imports of @raycast/api reach the stand-in too. Only the extension installs
    // @raycast/utils, so a test that mocks it names the same module the extension imports.
    alias: {
      "@raycast/api": here("support/raycast-api.tsx"),
      "@raycast/utils": here("../extension/node_modules/@raycast/utils/dist/module.js"),
    },
    // The extension's code resolves packages from extension/node_modules and the tests from
    // tests/node_modules. One React for both, or hooks see two copies.
    dedupe: ["react", "react-dom"],
  },
  test: {
    include: ["**/*.test.{ts,tsx}"],
    exclude: ["node_modules/**"],
    setupFiles: ["vitest.setup.ts"],
    server: { deps: { inline: [/@raycast\/utils/] } },
  },
});
