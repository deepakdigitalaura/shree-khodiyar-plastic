// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  // Hostinger deploy runs as a persistent Node process (PM2), not Cloudflare/Vercel.
  // inlineDynamicImports also works around a rolldown-vite bug where the CJS interop
  // helper (__commonJSMin) isn't shared across split server chunks (e.g.
  // @floating-ui/react-dom), causing a runtime crash. Bundling the server into one
  // file sidesteps it; there's no serverless cold-start cost since this runs as a
  // single persistent process.
  nitro: {
    preset: "node-server",
    rolldownConfig: {
      output: { inlineDynamicImports: true },
    },
  },
});
