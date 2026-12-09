import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
// base "./": il sito funziona sia su albe2004.github.io/portfolio/ sia in qualsiasi altra cartella.
// Niente più "singlefile": JS, CSS e font sono file separati, scaricati in parallelo
// e tenuti in cache dal browser invece di essere incollati dentro l'HTML.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // React e framer-motion cambiano di rado: in un file a parte restano in cache tra un aggiornamento e l'altro
        manualChunks: { vendor: ["react", "react-dom", "react-dom/client", "framer-motion"] },
      },
    },
  },
});
