import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import SupplementsAddForm from "../components/Supplements_AddForm.jsx";
import { deleteSupplement, fetchCategories, fetchSupplement, updateSupplement } from "../api.js";
import { MEAL_LABELS } from "../constants.js";
import { longDay } from "../utils/dates.js";
import styles from "./SupplementDetailPage.module.css";


export default function SupplementDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [supplement, setSupplement] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    let ignore = false;

    Promise.all([fetchSupplement(id), fetchCategories()])
      .then(([dataSupplement, dataCategories]) => {
        if (!ignore) {
          setSupplement(dataSupplement);
          setCategories(dataCategories);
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

  async function handleSave(changes) {
    const updated = await updateSupplement(supplement.id, changes);
    setSupplement(updated);
    setEditing(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${supplement.name}"?`)) return;
    try {
      await deleteSupplement(supplement.id);
      navigate("/"); // inapoi la lista dupa stergere
    } catch (err) {
      setError(err.message);
    }
  }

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

  if (error && !supplement) {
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
        {editing ? (
          <>
            <h2 className={styles.title}>Edit supplement</h2>
            <SupplementsAddForm
              categories={categories}
              initial={supplement}
              onSubmit={handleSave}
              submitLabel="SAVE"
              resetAfterSave={false}
              showDetails
            />
            <button type="button" className={styles.cancel} onClick={() => setEditing(false)}>
              Cancel
            </button>
          </>
        ) : (
          <>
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
              <dt>Category</dt>
              <dd>{supplement.category_name ?? "No category"}</dd>
              <dt>Role</dt>
              <dd>{supplement.role || "–"}</dd>
              <dt>Brand</dt>
              <dd>{supplement.brand || "–"}</dd>
              <dt>Started</dt>
              <dd>{supplement.startDate ? longDay(supplement.startDate) : "–"}</dd>
              <dt>Status</dt>
              <dd>{supplement.taken ? "Taken today" : "Not taken yet"}</dd>
              <dt>Added</dt>
              <dd>{new Date(supplement.created_at).toLocaleString("en-GB")}</dd>
            </dl>

            {error && (
              <p className="error" data-testid="error">
                {error}
              </p>
            )}

            <div className={styles.actions}>
              <button
                type="button"
                className="btn"
                onClick={() => setEditing(true)}
                data-testid="detail-edit"
              >
                EDIT
              </button>
              <button
                type="button"
                className={`btn ${styles.danger}`}
                onClick={handleDelete}
                data-testid="detail-delete"
              >
                DELETE
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}