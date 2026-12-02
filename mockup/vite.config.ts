import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Static build only: relative paths so it can be hosted on GitHub Pages or Vercel as plain files.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
