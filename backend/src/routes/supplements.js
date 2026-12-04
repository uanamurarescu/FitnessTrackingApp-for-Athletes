import { Router } from "express";
import { parseId, validateSupplement } from "../validation.js";

const router = Router();

let supplements = [
  {
    id: 1,
    name: "creatine",
    dose: "6 g",
    mealLog: "breakfast",
    taken: false,
    role: "Strength and power output during training",
    startDate: "2026-09-01",
    brand: "",
  },
  {
    id: 2,
    name: "magnesium bisglycinate",
    dose: "400mg",
    mealLog: "dinner",
    taken: false,
    role: "Sleep quality and muscle relaxation",
    startDate: "2026-10-15",
    brand: "",
  },
  {
    id: 3,
    name: "magnesium",
    dose: "400 mg",
    mealLog: "lunch",
    taken: false,
    role: "Recovery and muscle function",
    startDate: "2026-10-15",
    brand: "",
  },
];
let nextId = 4;

// Checks :id and finds the supplement, or answers with 400 / 404
function findIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Invalid id" });
    return -1;
  }
  const index = supplements.findIndex((s) => s.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Supplement not found" });
  }
  return index;
}

// GET /supplements
router.get("/", (req, res) => {
  res.json(supplements);
});

// GET /supplements/:id
router.get("/:id", (req, res) => {
  const index = findIndex(req, res);
  if (index === -1) return;
  res.json(supplements[index]);
});

// POST /supplements
router.post("/", (req, res) => {
  const { erori, date } = validateSupplement(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const supplement = { id: nextId++, ...date };
  supplements.push(supplement);
  res.status(201).json(supplement);
});

// PATCH /supplements/:id (partial update)
router.patch("/:id", (req, res) => {
  const index = findIndex(req, res);
  if (index === -1) return;
  const { erori, date } = validateSupplement(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  supplements[index] = { ...supplements[index], ...date };
  res.json(supplements[index]);
});

// DELETE /supplements/:id
router.delete("/:id", (req, res) => {
  const index = findIndex(req, res);
  if (index === -1) return;
  supplements.splice(index, 1);
  res.status(204).end();
});

export default router;