import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    define: {
      "process.env.VITE_APP_PUBLIC_URL": JSON.stringify(
        env.VITE_APP_PUBLIC_URL
      ),
    },
    plugins: [react()],
    resolve: {
      alias: { "@": path.resolve(__dirname, "src") },
    },
    server: {
      host: true,
      port: 4173,
      strictPort: true,
      cors: true,
      headers: { "Access-Control-Allow-Origin": "*" },
      hmr: true,
      allowedHosts: [""], // ✅ Bu joyga qo'shildi
    },
    preview: {
      host: true,
      port: 4173,
      strictPort: true,
      cors: true,
      allowedHosts: [""],
    },
  };
});
