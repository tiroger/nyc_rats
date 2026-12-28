import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative, so one build works at a domain's root and under a project path.
  base: process.env.BASE_PATH || "./",
  build: { target: "es2022" },
});
