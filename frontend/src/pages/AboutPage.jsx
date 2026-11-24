import styles from "./AboutPage.module.css";


export default function AboutPage() {
  return (
    <div className="page">
      <h1 className={`section-title ${styles.title}`}>About.</h1>

      <section className="page-card">
        <h2 className={styles.heading}>Fitness Tracking App for Athletes</h2>
        <p className={styles.text}>
          Fully focused on any athletes' fitness needs, the app aims to be an all-in-one place
          for every kind of fitness tracking, for people who practice any physical activity,
          from weightlifting or running to elite sports. It tracks food, water, supplements,
          recovery, injuries and training, as a personal journal of fitness progress.
        </p>
        <p className={styles.text}>
          Built step by step during the semester, for the Web Technologies project.
        </p>
        <p className={styles.stack}>
          Stack: React, Vite, React Router, json-server.
        </p>
      </section>
    </div>
  );
}