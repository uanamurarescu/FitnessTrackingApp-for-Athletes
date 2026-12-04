import { useState } from "react";
import { MEAL_OPTIONS } from "../constants.js";
import styles from "./Supplements_AddForm.module.css";

const NAME_MAX = 60;
const DOSE_MAX = 20;
const TEXT_MAX = 100;
const DOSE_PATTERN = /^\d+([.,]\d+)?\s?(g|mg|mcg|iu|ml)$/i;

const EMPTY = {
  name: "",
  dose: "",
  mealLog: "",
  category_id: null,
  taken: false,
  role: "",
  brand: "",
  startDate: "",
};

export default function SupplementsAddForm({
  categories = [],
  initial = EMPTY,
  onSubmit,
  submitLabel = "ADD",
  resetAfterSave = true,
  showDetails = false,
}) {
  const [name, setName] = useState(initial.name);
  const [dose, setDose] = useState(initial.dose);
  const [mealLog, setMealLog] = useState(initial.mealLog);
  const [categoryId, setCategoryId] = useState(initial.category_id ?? null);
  const [taken, setTaken] = useState(initial.taken);
  const [role, setRole] = useState(initial.role ?? "");
  const [brand, setBrand] = useState(initial.brand ?? "");
  const [startDate, setStartDate] = useState(initial.startDate ?? "");
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);

  function validate() {
    const n = name.trim();
    const d = dose.trim();
    if (n === "") return "Supplement name is required.";
    if (n.length > NAME_MAX) return `The name has at most ${NAME_MAX} characters.`;
    if (d === "") return "Dose is required.";
    if (d.length > DOSE_MAX) return `The dose has at most ${DOSE_MAX} characters.`;
    if (!DOSE_PATTERN.test(d)) return "The dose is not valid. Please use the format: 5 g, 2000 IU, etc.";
    if (!MEAL_OPTIONS.some((m) => m.value === mealLog)) return "Choose the meal.";
    if (role.trim().length > TEXT_MAX) return `The role has at most ${TEXT_MAX} characters.`;
    if (brand.trim().length > TEXT_MAX) return `The brand has at most ${TEXT_MAX} characters.`;
    return "";
  }

  function reset() {
    setName(EMPTY.name);
    setDose(EMPTY.dose);
    setMealLog(EMPTY.mealLog);
    setCategoryId(EMPTY.category_id);
    setTaken(EMPTY.taken);
    setRole(EMPTY.role);
    setBrand(EMPTY.brand);
    setStartDate(EMPTY.startDate);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const message = validate();
    if (message) {
      setFormError(message);
      return;
    }
    setFormError("");
    setSending(true);
    const data = {
      name: name.trim(),
      dose: dose.trim(),
      mealLog,
      category_id: categoryId,
      taken,
    };
    if (showDetails) {
      data.role = role.trim();
      data.brand = brand.trim();
      data.startDate = startDate;
    }
    try {
      await onSubmit(data);
      if (resetAfterSave) reset();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      className={showDetails ? `${styles.form} ${styles.edit}` : styles.form}
      onSubmit={handleSubmit}
      noValidate
      aria-label={showDetails ? "Edit supplement" : "Add supplement"}
      data-testid="form"
    >
      <div className={styles.row}>
        <input
          className={`input ${styles.nameInput}`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter supplement name.."
          aria-label="Supplement name"
          maxLength={NAME_MAX}
          aria-invalid={Boolean(formError)}
          data-testid="form-title"
        />
        <input
          className="input"
          type="text"
          value={dose}
          onChange={(e) => setDose(e.target.value)}
          placeholder="Dose (e.g. 5 g).."
          aria-label="Dose"
          maxLength={DOSE_MAX}
          aria-invalid={Boolean(formError)}
          data-testid="form-dose"
        />
        <div className="select-wrap select-wrap--light">
          <select
            className="input"
            value={mealLog}
            onChange={(e) => setMealLog(e.target.value)}
            aria-label="Meal"
            required
            data-testid="form-mealLog"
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
        <div className="select-wrap select-wrap--light">
          <select
            className="input"
            value={categoryId ?? ""}
            onChange={(e) => setCategoryId(e.target.value === "" ? null : Number(e.target.value))}
            aria-label="Category"
            data-testid="form-category_id"
          >
            <option value="">No category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <span className="material-symbols-rounded" aria-hidden="true">
            expand_more
          </span>
        </div>

        {!showDetails && (
          <button type="submit" className={`btn ${styles.add}`} disabled={sending} data-testid="form-submit">
            {sending ? "SAVING..." : submitLabel}
          </button>
        )}
      </div>

      {showDetails && (
        <>
          <div className={styles.details}>
            <input
              className="input"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Role (e.g. recovery).."
              aria-label="Role"
              maxLength={TEXT_MAX}
              data-testid="form-role"
            />
            <input
              className="input"
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Brand.."
              aria-label="Brand"
              maxLength={TEXT_MAX}
              data-testid="form-brand"
            />
            <input
              className="input"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              aria-label="Start date"
              data-testid="form-startDate"
            />
          </div>

          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={taken}
              onChange={(e) => setTaken(e.target.checked)}
              data-testid="form-taken"
            />
            Taken today
          </label>

          <button type="submit" className={`btn ${styles.save}`} disabled={sending} data-testid="form-submit">
            {sending ? "SAVING..." : submitLabel}
          </button>
        </>
      )}

      {formError && (
        <p className={showDetails ? "error" : styles.error} role="alert" data-testid="form-error">
          {formError}
        </p>
      )}
    </form>
  );
}