import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

function localApiChatPlugin(mode) {
  return {
    name: "local-api-chat-dev-middleware",
    configureServer(server) {
      const env = loadEnv(mode, process.cwd(), "");
      for (const key of ["MESH_API_KEY", "MESH_API_BASE_URL", "GEMINI_API_KEY"]) {
        if (env[key] && !process.env[key]) {
          process.env[key] = env[key];
        }
      }

      server.middlewares.use("/api/chat", async (req, res, next) => {
        try {
          const { default: handler } = await server.ssrLoadModule("/api/chat.js");
          await handler(req, res);
        } catch (err) {
          next(err);
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), localApiChatPlugin(mode)],
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
}));
