import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";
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
  plugins: [react(), stripGeneratedRouteTypes],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.js"],
    include: ["src/**/*.{test,spec}.{js,jsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
