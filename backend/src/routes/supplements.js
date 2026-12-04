import { Router } from "express";
import { pool } from "../db.js";
import { parseId, validateSupplement } from "../validation.js";

const router = Router();

const DEMO_USER_ID = 1;

const SELECT_SUPPLEMENT = `
  SELECT s.id, s.name, s.dose, s.mealLog, s.taken, s.role, s.brand, s.startDate,
         s.category_id, c.name AS category_name, s.created_at
  FROM supplements s
  LEFT JOIN categories c ON c.id = s.category_id
`;

function mapSupplement(row) {
  return { ...row, taken: Boolean(row.taken) };
}

async function getSupplement(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_SUPPLEMENT} WHERE s.id = ? AND s.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapSupplement(rows[0]) : null;
}


async function loadSupplement(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Invalid id" });
    return null;
  }
  const supplement = await getSupplement(id, DEMO_USER_ID);
  if (!supplement) {
    res.status(404).json({ error: "Supplement not found" });
    return null;
  }
  return supplement;
}

// GET /supplements
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_SUPPLEMENT} WHERE s.user_id = ? ORDER BY s.taken ASC, s.created_at DESC, s.id DESC`,
    [DEMO_USER_ID]
  );
  res.json(rows.map(mapSupplement));
});

// GET /supplements/:id
router.get("/:id", async (req, res) => {
  const supplement = await loadSupplement(req, res);
  if (supplement) res.json(supplement);
});

// POST /supplements
router.post("/", async (req, res) => {
  const { erori, date } = validateSupplement(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  // Semnele de întrebare țin datele în afara textului SQL: fără SQL injection
  const [result] = await pool.query(
    `INSERT INTO supplements (user_id, category_id, name, dose, mealLog, taken, role, brand, startDate)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      DEMO_USER_ID,
      date.category_id,
      date.name,
      date.dose,
      date.mealLog,
      date.taken,
      date.role,
      date.brand,
      date.startDate,
    ]
  );
  res.status(201).json(await getSupplement(result.insertId, DEMO_USER_ID));
});

// PATCH /supplements/:id (modificare parțială)
router.patch("/:id", async (req, res) => {
  const supplement = await loadSupplement(req, res);
  if (!supplement) return;
  const { erori, date } = validateSupplement(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const columns = Object.keys(date); 
  if (columns.length === 0) {
    return res.status(400).json({ error: "Nothing to update" });
  }
  const set = columns.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE supplements SET ${set} WHERE id = ? AND user_id = ?`,
    [...columns.map((col) => date[col]), supplement.id, DEMO_USER_ID]
  );
  res.json(await getSupplement(supplement.id, DEMO_USER_ID));
});

// DELETE /supplements/:id
router.delete("/:id", async (req, res) => {
  const supplement = await loadSupplement(req, res);
  if (!supplement) return;
  await pool.query("DELETE FROM supplements WHERE id = ? AND user_id = ?", [
    supplement.id,
    DEMO_USER_ID,
  ]);
  res.status(204).end();
});

export default router;