import FoodTrackCard from "./Food_TrackCard.jsx";
import FoodWaterIntake from "./Food_WaterIntake.jsx";
import { MEAL_OPTIONS } from "../constants.js";
import styles from "./Food_TrackList.module.css";

export default function FoodTrackList({ foods, onDelete, waterMl, waterGoalMl, onWaterChange }) {
  const totalGrams = foods.reduce((sum, e) => sum + e.quantity, 0);
 
  return (
    <section className="list-panel" id="food-list" aria-labelledby="foodListTitle">
      <div className="list-panel-head">
        <h2 className="section-title" id="foodListTitle">
          Food eaten today.
        </h2>
        <p className="list-count">
          {foods.length} {foods.length === 1 ? "item" : "items"}, {totalGrams} g in total
        </p>
      </div>
      <p className="list-sub">Shortcut logger for your meals from today.</p>
 
      <div className={styles.mealColumns}>
        {MEAL_OPTIONS.map((meal, index) => {
          const mealFoods = foods.filter((e) => e.mealLog === meal.value);
          const mealGrams = mealFoods.reduce((sum, e) => sum + e.quantity, 0);
 
          return (
            <section
              key={meal.value}
              className={styles.mealCol}
              style={{ "--meal": `var(--meal-${index + 1})` }}
              aria-label={meal.label}
            >
              <header className={styles.mealHead}>
                <h3 className={styles.mealTitle}>{meal.label}</h3>
                <p className={styles.mealTotal}>
                  {mealFoods.length} · {mealGrams} g
                </p>
              </header>
 
              {mealFoods.length === 0 ? (
                <p className="empty">No food yet.</p>
              ) : (
                <ul className={styles.mealItems}>
                  {mealFoods.map((food) => (
                    <FoodTrackCard key={food.id} food={food} onDelete={onDelete} />
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      <FoodWaterIntake waterMl={waterMl} goalMl={waterGoalMl} onChange={onWaterChange} />
    </section>
  );
 
}