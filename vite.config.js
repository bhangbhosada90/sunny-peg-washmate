// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { readFileSync, writeFileSync } from "node:fs";

function removeGeneratedTypes(code) {
  return code.replace(/\nimport type \{ getRouter \}[\s\S]*$/, "");
}

function cleanGeneratedRouteTree() {
  const routeTreePath = new URL("./src/routeTree.gen.js", import.meta.url);
  try {
    const code = readFileSync(routeTreePath, "utf8");
    writeFileSync(routeTreePath, removeGeneratedTypes(code));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

cleanGeneratedRouteTree();

const stripGeneratedRouteTypes = {
  name: "strip-generated-route-types",
  enforce: "pre",
  transform(code, id) {
    if (!id.endsWith("/routeTree.gen.js")) return null;
    return removeGeneratedTypes(code);
  },
  closeBundle() {
    cleanGeneratedRouteTree();
  },
};

export default defineConfig({
  plugins: [stripGeneratedRouteTypes],
  tanstackStart: {
    router: {
      generatedRouteTree: "./routeTree.gen.js",
      disableTypes: true,
    },
    // Redirect TanStack Start's bundled server entry to src/server.js (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
