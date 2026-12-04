import { Link } from "react-router-dom";
import { MEAL_LABELS } from "../constants.js";
import styles from "./Supplements_Card.module.css";


export default function SupplementsCard({ supplement, onToggle, onDelete }) {
  const s = supplement;

  return (
    <li
      className={s.taken ? `${styles.cell} ${styles.taken}` : styles.cell}
      data-testid="item"
      data-id={s.id}
    >
      <div className={styles.check}>
        <input
          type="checkbox"
          checked={s.taken}
          onChange={() => onToggle(s.id)}
          aria-label={`Mark ${s.name} as taken`}
          data-testid="item-toggle"
        />
        <div className={styles.text}>
          <Link to={`/supplements/${s.id}`} className={styles.name} data-testid="item-link">
            {s.name}
          </Link>
          <span className={styles.dose}>{s.dose}</span>
        </div>
      </div>
      <div className={styles.tags}>
        {s.category_name && <span className={styles.category}>{s.category_name}</span>}
        <span className={styles.meal}>{MEAL_LABELS[s.mealLog] ?? s.mealLog}</span>
      </div>
      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(s.id)}
        aria-label={`Delete ${s.name}`}
        data-testid="item-delete"
      >
        <span className="material-symbols-rounded" aria-hidden="true">
          close
        </span>
      </button>
    </li>
  );
}