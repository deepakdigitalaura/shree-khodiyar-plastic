import { createServerFn } from "@tanstack/react-start";
import { getSession, updateSession, clearSession } from "@tanstack/react-start/server";
import bcrypt from "bcryptjs";
import { getAdminUserByEmail } from "./db/queries";
import { sessionConfig } from "./admin/middleware";

type AdminSessionData = { adminUserId: number; email: string };

export const getAdminSession = createServerFn({ method: "GET" }).handler(async () => {
  const session = await getSession<AdminSessionData>(sessionConfig());
  return session.data.adminUserId ? { email: session.data.email } : null;
});

export const loginServerFn = createServerFn({ method: "POST" })
  .validator((data: { email: string; password: string }) => data)
  .handler(async ({ data }) => {
    const user = await getAdminUserByEmail(data.email);
    if (!user) return { success: false as const, error: "Invalid email or password" };

    const valid = await bcrypt.compare(data.password, user.passwordHash);
    if (!valid) return { success: false as const, error: "Invalid email or password" };

    await updateSession<AdminSessionData>(sessionConfig(), {
      adminUserId: user.id,
      email: user.email,
    });
    return { success: true as const };
  });

export const logoutServerFn = createServerFn({ method: "POST" }).handler(async () => {
  await clearSession(sessionConfig());
});
