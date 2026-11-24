import { useState } from "react";
import { MEAL_OPTIONS } from "../constants.js";
import styles from "./Food_AddForm.module.css";

export default function FoodAddForm({ onAdd }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [mealLog, setMealLog] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const clearName = name.trim();
    const grams = Number(quantity);

    if (clearName === "") {
      setError("A name needs to be written.");
      return;
    }
    if (!Number.isFinite(grams) || grams <= 0) {
      setError("Quantity must be a positive number.");
      return;
    }
    if (!MEAL_OPTIONS.some((m) => m.value === mealLog)) {
      setError("Invalid meal.");
      return;
    }

    onAdd({ name: clearName, quantity: grams, mealLog });

    setName("");
    setQuantity("");
    setMealLog("");
    setError("");
  }

  return (
    <form
      className={`panel ${styles.tracker}`}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="trackerTitle"
    >
      <div className={styles.trackerSide}>
        <button type="submit" className={styles.addBtn}>
          ADD
        </button>
        <h2 className={styles.trackerTitle} id="trackerTitle">
          Food <br />Tracker <br />Shortcut.
        </h2>
      </div>
 
      <div className={styles.trackerFields}>
        <input
          className={styles.field}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Food Name.."
          aria-label="Food name"
          maxLength={60}
        />
        <input
          className={styles.field}
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Enter the quantity.."
          aria-label="Quantity (grams)"
          min="1"
          step="1"
        />
        <div className="select-wrap">
          <select
            className={styles.field}
            value={mealLog}
            onChange={(e) => setMealLog(e.target.value)}
            aria-label="Meal"
            required
          >
            <option value="" disabled>
              Choose the meal
            </option>
            {MEAL_OPTIONS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
          <span className="material-symbols-rounded" aria-hidden="true">
            expand_more
          </span>
        </div>
 
        {error && (
          <p className={styles.trackerError} role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}