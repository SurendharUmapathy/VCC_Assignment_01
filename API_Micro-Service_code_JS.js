const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
app.use(express.json());

const DB_HOST = "192.168.100.3";
const DB_USER = "appuser";
const DB_PASS = "AppPass@123";
const DB_NAME = "appdb";

app.get("/pingtest", (req, res) => {
  res.json({ isconnected: "Yes-connected_to_vm2", message: "first_Assignment_output_generated - Surendhar M25AI2057", messagetime: new Date().toISOString() });
});

app.get("/db-test", async (req, res) => {
  try {
    const conn = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASS,
      database: DB_NAME,
    });

    const [rows] = await conn.query("SELECT NOW() AS now");
    await conn.end();

    res.json({ db: "connected", now: rows[0].now });
  } catch (err) {
    res.status(500).json({ db: "failed", error: err.message });
  }
});

app.post("/items", async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "name is required" });

  try {
    const conn = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASS,
      database: DB_NAME,
    });

    await conn.query(
      "CREATE TABLE IF NOT EXISTS items (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255) NOT NULL)"
    );

    const [result] = await conn.query("INSERT INTO items (name) VALUES (?)", [name]);
    await conn.end();

    res.status(201).json({ id: result.insertId, name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/items", async (req, res) => {
  try {
    const conn = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASS,
      database: DB_NAME,
    });

    await conn.query(
      "CREATE TABLE IF NOT EXISTS items (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255) NOT NULL)"
    );

    const [rows] = await conn.query("SELECT id, name FROM items ORDER BY id DESC");
    await conn.end();

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`API listening on port ${PORT}`);
});
