import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

export default defineConfig({
  server: { port: 3000 },
  resolve: { dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-start"] },
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({ server: { entry: "server" } }),
    nitro({
      preset: process.env.NITRO_PRESET ?? "node-server",
      // Cloudflare preview deploys (wrangler versions upload) require a
      // previews block in the generated wrangler config; empty = same
      // settings as production (no separate preview bindings needed).
      cloudflare: { wrangler: { previews: {} } },
    }),
    viteReact(),
  ],
});
