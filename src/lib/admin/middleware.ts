import { createMiddleware } from "@tanstack/react-start";
import { getSession } from "@tanstack/react-start/server";

type AdminSessionData = { adminUserId: number; email: string };

export function sessionConfig() {
  const password = process.env.SESSION_SECRET;
  if (!password) throw new Error("SESSION_SECRET env var is not set");
  return {
    password,
    name: "khodiyar_admin",
    maxAge: 60 * 60 * 24 * 7,
    cookie: { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/" },
  };
}

export const requireAdmin = createMiddleware({ type: "function" }).server(async ({ next }) => {
  const session = await getSession<AdminSessionData>(sessionConfig());
  if (!session.data.adminUserId) throw new Error("Unauthorized");
  return next({ context: { adminUserId: session.data.adminUserId } });
});
