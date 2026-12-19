// Load environment variables
import "dotenv/config";

import mysql2 from "mysql2/promise";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const caFile = process.env.DB_SSL_CA || "./certs/isrgrootx1.pem";

const caPath = path.resolve(__dirname, "../", caFile);

const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "mydatabase",

  ssl: {
    ca: fs.readFileSync(caPath),
    minVersion: "TLSv1.2",
  },

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

const db = mysql2.createPool(dbConfig);

export default db;