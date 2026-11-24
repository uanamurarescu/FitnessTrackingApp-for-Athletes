import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";


export default function NotFoundPage() {
  return (
    <div className="page" data-testid="not-found">
      <h1 className={`section-title ${styles.title}`}>Page not found.</h1>

      <section className="page-card">
        <p className={styles.text}>The address you asked for doesn't lead anywhere.</p>
        <Link to="/" className="page-back">
          <span className="material-symbols-rounded" aria-hidden="true">chevron_left</span>
          Back to dashboard
        </Link>
      </section>
    </div>
  );
}