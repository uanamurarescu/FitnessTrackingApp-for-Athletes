import styles from "./Food_TrackCard.module.css";

export default function FoodTrackCard({ food, onDelete }) {
  return (
    <li className={styles.card}>
      <div className={styles.main}>
        <h4 className={styles.name}>{food.name}</h4>
        <p className={styles.details}>{food.quantity} g</p>
      </div>
      {onDelete && (
        <button
          type="button"
          className="delete-btn"
          onClick={() => onDelete(food.id)}
          aria-label={`Delete ${food.name}`}
        >
          <span className="material-symbols-rounded" aria-hidden="true">
            close
          </span>
        </button>
      )}
    </li>
  );
}