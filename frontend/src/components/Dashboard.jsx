import { Link } from "react-router-dom";
import { DAILY_GOALS } from "./nutrition.js";
import { sectionPath } from "../sections.js";
import styles from "./Dashboard.module.css";

const MACRO_BARS = [
  { key: "carbs", label: "carbs." },
  { key: "protein", label: "protein." },
  { key: "fats", label: "fats." },
];

function shortDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}/${month}`;
}

function longDate(date) {
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
}

function formatLiters(ml) {
  return `${Number((ml / 1000).toFixed(2))} L`;
}


export default function Dashboard({
  selectedDate,
  prevDay,
  nextDay,
  onPrevDay,
  onNextDay,
  day,
  macros,
  kcalEaten,
  kcalLeft,
  kcalGoal,
  missingNutrition,
  children,
}) {
  function barWidth(key) {
    const progress = Math.min(macros[key] / DAILY_GOALS[key], 1);
    return `${Math.round(40 + 60 * progress)}%`;
  }

  return (
    <div className={styles.dashboard}>
      <section className={styles.leftCol} aria-label="Daily summary">
        <nav className={styles.dateNav} aria-label="Date navigation">
          <button
            type="button"
            className={`${styles.dateChip} ${styles.prev}`}
            onClick={onPrevDay}
            aria-label={`Previous day, ${longDate(prevDay)}`}
          >
            <span className="material-symbols-rounded" aria-hidden="true">chevron_left</span>
            <span>{shortDate(prevDay)}</span>
          </button>
          <h2 className={styles.currentDate}>{longDate(selectedDate)}</h2>
          <button
            type="button"
            className={styles.dateChip}
            onClick={onNextDay}
            aria-label={`Next day, ${longDate(nextDay)}`}
          >
            <span>{shortDate(nextDay)}</span>
            <span className="material-symbols-rounded" aria-hidden="true">chevron_right</span>
          </button>
        </nav>

        <div className={styles.greetingRow}>
          <h1 className={styles.greeting}>
            <span className={styles.hi}>Hi,</span>
            <span className={styles.name}>Oana.</span>
          </h1>
          <div className={styles.shortcuts}>
            <Link to={sectionPath("measurements")} className={styles.tagLink}>
              measurements.
            </Link>
            <Link to={sectionPath("weight-history")} className={styles.tagLink}>
              weight history.
            </Link>
          </div>
        </div>

        <p className={styles.subtitle}>Let's set up your log for today.</p>

        <div className={styles.statGrid}>
          <article className={styles.statCard}>
            <h3>Steps</h3>
            <p className={styles.statBig}>
              <span className="material-symbols-rounded" aria-hidden="true">directions_walk</span>
              <span>{day.steps}</span>
            </p>
          </article>

          <article className={styles.statCard}>
            <h3>Calories</h3>
            <p className={styles.statLine}>eaten : <b>{kcalEaten}</b></p>
            <p className={styles.statLine}>
              left : <b>{kcalLeft}</b>
              <span className="material-symbols-rounded" aria-hidden="true">rice_bowl</span>
            </p>
          </article>

          <article className={styles.statCard}>
            <h3>Water<br />intake</h3>
            <div className={styles.waterRow}>
              <p className={styles.statValue}>{formatLiters(day.waterMl)}</p>
              <span className={`material-symbols-rounded ${styles.waterIcon}`} aria-hidden="true">
                water_bottle
              </span>
            </div>
          </article>

          <article className={`${styles.statCard} ${styles.rest}`}>
            <h3>Rest<br />day</h3>
            <span className={`material-symbols-rounded ${styles.restIcon}`} aria-hidden="true">
              accessibility_new
            </span>
          </article>

          <Link to={sectionPath("self-notes")} className={styles.selfNotes}>
            <span>Self<br />Notes.</span>
          </Link>
        </div>
      </section>

      <section className={styles.foodLog} aria-labelledby="foodLogTitle">
        <div>
          <h2 className="section-title" id="foodLogTitle">Food Log.</h2>
          <div className={styles.chipCloud}>
            <Link to={sectionPath("supplements")} className={`${styles.chip} ${styles.chipWide}`}>
              Supplements
            </Link>
            <Link to={sectionPath("calories")} className={styles.chip}>Calories</Link>
            <Link to={sectionPath("food")} className={styles.chip}>Food</Link>
            <span className={styles.miniTag}>
              <span className={styles.star} aria-hidden="true">✳</span> Surplus
            </span>
          </div>
        </div>

        <div className={styles.macros}>
          {MACRO_BARS.map((bar) => (
            <div
              key={bar.key}
              className={styles.macro}
              style={{ "--w": barWidth(bar.key) }}
              title={`${Math.round(macros[bar.key])} of ${DAILY_GOALS[bar.key]} g`}
            >
              <span>{bar.label}</span><b>{Math.round(macros[bar.key])}</b>
            </div>
          ))}
          <Link
            to={sectionPath("calories")}
            className={styles.kcalLine}
            aria-label={`Total calories: ${kcalEaten} of ${kcalGoal} kcal`}
            title={missingNutrition ? `${missingNutrition} food(s) without nutrition data are not counted` : undefined}
          >
            <span className={styles.spark} aria-hidden="true">✦</span>
            <span className={styles.kcalText}>{kcalEaten} kcal</span>
          </Link>
        </div>
      </section>

      <section className={styles.workoutLog} aria-labelledby="workoutLogTitle">
        <h2 className="section-title" id="workoutLogTitle">Workout Log.</h2>
        <div className={styles.btnStack}>
          <Link to={sectionPath("workouts")} className={styles.pillBtn}>Workouts</Link>
          <Link to={sectionPath("cardio")} className={styles.pillBtn}>Cardio</Link>
        </div>
      </section>


      <div className={styles.tracker}>{children}</div>

      <section className={styles.recoveryLog} aria-labelledby="recoveryLogTitle">
        <h2 className="section-title" id="recoveryLogTitle">Recovery Log.</h2>
        <div className={styles.btnGrid}>
          <Link to={sectionPath("sleep")} className={styles.pillBtn}>Sleep</Link>
          <Link to={sectionPath("massage")} className={styles.pillBtn}>Massage</Link>
          <Link to={sectionPath("mobility")} className={styles.pillBtn}>Mobility</Link>
          <Link to={sectionPath("medical-recovery")} className={styles.pillBtn}>Medical Recovery</Link>
          <Link to={sectionPath("injuries")} className={`${styles.miniTag} ${styles.injuriesTag}`}>
            <span className={styles.star} aria-hidden="true">✳</span> Injuries
          </Link>
        </div>
      </section>
    </div>
  );
}