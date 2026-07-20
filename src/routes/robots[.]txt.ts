import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { getRobotsTxt } from "@/lib/db/queries";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async () => {
        const content = await getRobotsTxt();
        return new Response(content, {
          headers: {
            "Content-Type": "text/plain",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
