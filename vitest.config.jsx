import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  pluginsreact()],
  test{
    environmentjsdom",
    globals,
    setupFiles"./src/test/setup.ts"],
    include"src/**/*.{test,spec}.{ts,tsx}"],
  },
  resolve{
    alias{ "@"resolve(__dirname, "./src") },
  },
});
