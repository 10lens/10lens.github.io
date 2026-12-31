import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Deployed inside the existing GitHub Pages site (10lens/10lens.github.io,
 * custom domain 旷淡.xyz) under /newyear/.
 * Override with VITE_BASE_PATH if the project is ever split into its own repo.
 */
export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/newyear/",
  plugins: [react(), tailwindcss()],
  build: {
    target: "es2020",
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("/framer-motion/") || id.includes("/motion-dom/") || id.includes("/motion-utils/")) {
            return "motion";
          }
          if (id.includes("/gsap/")) return "scroll";
          if (id.includes("/howler/")) return "audio";
          if (id.includes("/lucide-react/")) return "icons";
          if (id.includes("/react/") || id.includes("/react-dom/") || id.includes("/scheduler/")) {
            return "react";
          }
          return undefined;
        },
      },
    },
  },
});
