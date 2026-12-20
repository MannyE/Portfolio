import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative output allows hosting under a subdirectory (e.g. GitHub Pages).
  base: "./",
});
