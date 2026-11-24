import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchSupplement } from "../api.js";
import { MEAL_LABELS } from "../constants.js";
import { longDay } from "../utils/dates.js";
import styles from "./SupplementDetailPage.module.css";


export default function SupplementDetailPage() {
  const { id } = useParams();
  const [supplement, setSupplement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    let ignore = false;

    fetchSupplement(id)
      .then((data) => {
        if (!ignore) {
          setSupplement(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  const back = (
    <Link to="/" className="page-back">
      <span className="material-symbols-rounded" aria-hidden="true">chevron_left</span>
      Back to dashboard
    </Link>
  );

  if (loading) {
    return (
      <div className="page">
        {back}
        <p className="info" data-testid="loading">
          Loading supplement...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        {back}
        <section className="page-card">
          <p className="error" data-testid="error">
            The supplement could not be loaded: {error}
          </p>
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      {back}
      <p className={styles.kicker}>Daily supplements.</p>

      <section className={`page-card ${styles.detail}`} data-testid="detail">
        <h2
          className={supplement.taken ? `${styles.title} ${styles.done}` : styles.title}
          data-testid="detail-title"
        >
          {supplement.name}
        </h2>

        <dl className={styles.fields}>
          <dt>Dose</dt>
          <dd>{supplement.dose}</dd>
          <dt>Meal</dt>
          <dd>
            <span className={styles.meal}>
              {MEAL_LABELS[supplement.mealLog] ?? supplement.mealLog}
            </span>
          </dd>
          <dt>Role</dt>
          <dd>{supplement.role || "–"}</dd>
          <dt>Brand</dt>
          <dd>{supplement.brand || "–"}</dd>
          <dt>Started</dt>
          <dd>{supplement.startDate ? longDay(supplement.startDate) : "–"}</dd>
          <dt>Status</dt>
          <dd>{supplement.taken ? "Taken today" : "Not taken yet"}</dd>
          <dt>ID</dt>
          <dd>{supplement.id}</dd>
        </dl>
      </section>
    </div>
  );
}