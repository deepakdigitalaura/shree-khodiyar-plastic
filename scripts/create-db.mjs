// One-off: create the dedicated application database on the TiDB cluster.
import mysql from "mysql2/promise";

const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD } = process.env;

const connection = await mysql.createConnection({
  host: DB_HOST,
  port: Number(DB_PORT || 4000),
  user: DB_USER,
  password: DB_PASSWORD,
  ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true },
});

await connection.query("CREATE DATABASE IF NOT EXISTS khodiyar");
console.log("Database `khodiyar` ready.");
await connection.end();
