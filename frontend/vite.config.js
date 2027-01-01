import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The proxy forwards any /api request from the React dev server (port 5173)
// to the FastAPI backend (port 8000) — so the frontend code can simply
// call fetch("/api/...") with no CORS headaches.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:8000",
    },
  },
});
