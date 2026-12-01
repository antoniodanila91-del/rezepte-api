import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Alles, was mit /api anfängt, leitet Vite ans Backend weiter.
      // Der Browser spricht nur mit dem Frontend (gleiche Origin) -> kein CORS-Problem.
      "/api": {
        target: "http://api:3000",              // Service-Name im Docker-Netz, NICHT localhost
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),  // /api abschneiden: /api/recipes -> /recipes
      },
    },
  },
});
