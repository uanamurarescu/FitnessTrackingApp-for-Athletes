import mysql from "mysql2/promise";


export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "fitness",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "fitness_tracker",
  charset: "utf8mb4",
  dateStrings: ["DATE"],
  waitForConnections: true,
  connectionLimit: 10,
});