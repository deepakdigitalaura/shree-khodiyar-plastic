import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/laser-cutting")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
});
