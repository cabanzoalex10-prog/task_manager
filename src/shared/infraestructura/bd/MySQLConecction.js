import mysql from "mysql2/promise";
import "dotenv/config";

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

export async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log("MySQL conectado correctamente.");
    connection.release();
    return true;
  } catch (error) {
    console.error("Error al conectar a MySQL:", error.message);
    return false;
  }
}