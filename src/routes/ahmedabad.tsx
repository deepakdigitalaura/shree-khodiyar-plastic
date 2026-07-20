import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/ahmedabad")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
});
