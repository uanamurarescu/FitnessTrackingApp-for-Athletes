"""Generează database/seed-food.sql și database/seed-exercises.sql din datele externe.
Înlocuiește vechile import_usda.py și import_exercises.py: în loc să scrie direct în baza de date,
"""
import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "scripts" / "data"
OUT = ROOT / "database"
BATCH = 200 

HEADER = (
    "-- Fisier generat de scripts/export_seed_sql.py\n"
    "SET NAMES utf8mb4;\n"
    "USE fitness_tracker;\n\n"
)


def sql_text(value):
    if value is None or value == "":
        return "NULL"
    return "'" + value.replace("\\", "\\\\").replace("'", "''") + "'"


def write_inserts(path, table, columns, rows):
    with path.open("w", encoding="utf-8", newline="\n") as f:
        f.write(HEADER)
        for start in range(0, len(rows), BATCH):
            chunk = rows[start:start + BATCH]
            values = ",\n".join("  (" + ", ".join(sql_text(v) for v in row) + ")" for row in chunk)
            f.write(f"INSERT INTO {table} ({', '.join(columns)}) VALUES\n{values};\n\n")
    print(f"{path.relative_to(ROOT)}: {len(rows)} rânduri în {table}")


def export_food():
    rows = []
    with (DATA / "food.csv").open(encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            if row.get("data_type", "").strip().lower() != "foundation_food":
                continue
            name = row.get("description", "").strip()
            if name:
                rows.append((name,))
    write_inserts(OUT / "seed-food.sql", "Food", ["Name"], rows)


def export_exercises():
    with (DATA / "exercises.json").open(encoding="utf-8") as f:
        exercises = json.load(f)
    rows = []
    for item in exercises:
        name = (item.get("name") or "").strip()
        if not name:
            continue
        gif = (item.get("gif_url") or "").strip()
        rows.append((name, gif))
    write_inserts(OUT / "seed-exercises.sql", "Exercises", ["Name", "ExecutionForm"], rows)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    export_food()
    export_exercises()
