import SupplementsCard from "./Supplements_Card.jsx";
import styles from "./Supplements_List.module.css";


export default function SupplementsList({ supplements, loading, error, onToggle, onDelete, children }) {
  const taken = supplements.filter((s) => s.taken).length;

  return (
    <section className="list-panel" id="supplements-list" aria-labelledby="supplementsTitle">
      <div className="list-panel-head">
        <h2 className="section-title" id="supplementsTitle">
          Daily supplements.
        </h2>
        <p className="list-count">
          {supplements.length} supplements, {taken} taken
        </p>
      </div>
      <p className="list-sub">What to take today and with which meal.</p>

      {children}

      {loading && (
        <p className="info" data-testid="loading">
          Loading supplements...
        </p>
      )}

      {error && (
        <p className="error" data-testid="error">
          Something went wrong: {error}. Are the backend (<code>npm run dev</code> in backend/) and the database (<code>docker compose up -d</code>) running?
        </p>
      )}

      {!loading && supplements.length === 0 && (
        <p className="empty" data-testid="empty">
          No supplements yet.
        </p>
      )}

      {!loading && supplements.length > 0 && (
        <ul className={styles.table}>
          {supplements.map((s) => (
            <SupplementsCard key={s.id} supplement={s} onToggle={onToggle} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </section>
  );
}