import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// GET /categories (lista comună, folosită de select-ul din formular)
router.get("/", async (req, res) => {
  const [rows] = await pool.query("SELECT id, name FROM categories ORDER BY name");
  res.json(rows);
});

export default router;