import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: [
      "5882-2409-40c2-1004-909e-f0c4-4039-bfc5-a1e9.ngrok-free.app",
    ],
  },
});
