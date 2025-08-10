require("dotenv").config();
const { Client } = require("pg");

const client = new Client({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

async function main() {
  try {
    await client.connect();
    console.log("✅ Conexão com o banco de dados bem-sucedida!");

    const res = await client.query("SELECT NOW()");
    console.log("📅 Hora no banco:", res.rows[0]);

  } catch (err) {
    console.error("❌ Erro ao conectar:", err.message);
  } finally {
    await client.end();
  }
}

main();
