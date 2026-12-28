import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // O 'base' deve ser o nome do seu repositório para funcionar no GitHub Pages
  base: "/JordanaDePaula/",
});
