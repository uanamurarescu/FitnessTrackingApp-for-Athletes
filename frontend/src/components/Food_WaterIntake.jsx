import styles from "./Food_WaterIntake.module.css";


const WATER_AMOUNTS = [-250, 250, 500, 750];

function toLiters(ml) {
  return Number((ml / 1000).toFixed(2));
}

export default function FoodWaterIntake({ waterMl, goalMl, onChange }) {
  const progress = Math.min(waterMl / goalMl, 1);

  return (
    <section className={styles.box} aria-labelledby="waterTitle">
      <div className={styles.head}>
        <h3 className={styles.title} id="waterTitle">
          <span className="material-symbols-rounded" aria-hidden="true">water_drop</span>
          Water intake.
        </h3>
        <p className={styles.amount}>
          <b>{toLiters(waterMl)}</b> / {toLiters(goalMl)} L
        </p>
      </div>

      <div
        className={styles.bar}
        role="progressbar"
        aria-label="Water intake"
        aria-valuemin={0}
        aria-valuemax={goalMl}
        aria-valuenow={waterMl}
        aria-valuetext={`${toLiters(waterMl)} of ${toLiters(goalMl)} liters`}
      >
        <span className={styles.fill} style={{ width: `${progress * 100}%` }} />
      </div>

      <div className={styles.buttons}>
        {WATER_AMOUNTS.map((ml) => (
          <button
            key={ml}
            type="button"
            className={ml < 0 ? `${styles.btn} ${styles.minus}` : styles.btn}
            onClick={() => onChange(ml)}
            disabled={ml < 0 && waterMl === 0}
            aria-label={ml < 0 ? `Remove ${-ml} ml of water` : `Add ${ml} ml of water`}
          >
            {ml < 0 ? `− ${-ml} ml` : `+ ${ml} ml`}
          </button>
        ))}
      </div>
    </section>
  );
}