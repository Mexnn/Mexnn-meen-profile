import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  root: "src",
  base: "./",
  plugins: [
    tailwind(),
    {
      name: "portfolio-assets",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url.startsWith("/assets/"))
            req.url = "/@fs/" + process.cwd() + req.url;
          next();
        });
      },
    },
  ],
  server: { fs: { allow: [".."] } },
  build: { outDir: "../build", emptyOutDir: true, assetsDir: "static" },
});
