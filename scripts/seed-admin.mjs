// Plain Node script — run with: ADMIN_EMAIL=... ADMIN_PASSWORD=... node scripts/seed-admin.mjs
// Requires env vars: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, ADMIN_EMAIL, ADMIN_PASSWORD
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";

const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

if (!DB_HOST || !DB_USER || !DB_PASSWORD || !DB_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error(
    "Missing env vars. Required: DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, ADMIN_EMAIL, ADMIN_PASSWORD"
  );
  process.exit(1);
}

const connection = await mysql.createConnection({
  host: DB_HOST,
  port: Number(DB_PORT || 4000),
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true },
});

const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);

await connection.query(
  `INSERT INTO admin_users (email, password_hash) VALUES (?, ?)
   ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)`,
  [ADMIN_EMAIL, passwordHash]
);

console.log(`Admin user ready: ${ADMIN_EMAIL}`);
await connection.end();
