import { Link, useParams } from "react-router-dom";
import { findSection } from "../sections.js";
import NotFoundPage from "./NotFoundPage.jsx";
import styles from "./SectionPage.module.css";


export default function SectionPage() {
  const { slug } = useParams();
  const section = findSection(slug);

  
  if (!section) {
    return <NotFoundPage />;
  }

  return (
    <div className="page" data-testid="section">
      <Link to="/" className="page-back">
        <span className="material-symbols-rounded" aria-hidden="true">chevron_left</span>
        Back to dashboard
      </Link>

      <p className={styles.group}>{section.group}.</p>
      <h1 className={`section-title ${styles.title}`}>
        <span className="material-symbols-rounded" aria-hidden="true">{section.icon}</span>
        {section.title}.
      </h1>

      <section className={`page-card ${styles.card}`}>
        <p className={styles.soon}>This page is coming soon.</p>
        <p className={styles.note}>The {section.title.toLowerCase()} log will be added here.</p>
      </section>
    </div>
  );
}