import { execFileSync } from "node:child_process";
import { fileURLToPath, URL } from "node:url";
import { VitePWA } from "@unplugin-pwa/vite";
import Vue from "@vitejs/plugin-vue";
import namedPort from "named-port";
import { defineConfig } from "vite";
import VueRouter from "vue-router/vite";
import type { TreeNode } from "vue-router/unplugin";
import pkg from "./package.json" with { type: "json" };
import PWA_OPTIONS from "./src/constants/pwa-options.ts";

const commitSHA = execFileSync("git", ["rev-parse", "--short", "HEAD"], { encoding: "utf8" }).trim();
const commitDate = execFileSync("git", ["log", "-1", "--format=%cI"], { encoding: "utf8" }).trim();

const BRACKETS_REGEX = /[-[\]]+/g;
const SPACE_REGEX = /\s+/;
function getRouteName(node: TreeNode): string {
  if (!node.parent) return "";

  const { rawSegment } = node.value;
  const parentName = getRouteName(node.parent);
  if (rawSegment === "index") return parentName;

  const name = rawSegment
    .replace(BRACKETS_REGEX, " ") // replace -[] with space
    .split(SPACE_REGEX)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  if (!parentName) { return name; }
  return `${parentName} ${name}`;
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    VueRouter({
      dts: "./src/types/lib/typed-router.ts",
      caseSensitive: true, // remove in vue-router@6
      getRouteName
    }),
    Vue(),
    VitePWA(PWA_OPTIONS)
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    }
  },
  define: {
    "import.meta.env.VITE_GIT_COMMIT_SHA": JSON.stringify(commitSHA),
    "import.meta.env.VITE_GIT_COMMIT_DATE": JSON.stringify(commitDate)
  },
  server: {
    port: namedPort(pkg.name, { min: 7000, max: 10000 })
  }
});
