import { useEffect, useState } from "react";
import Dashboard from "../components/Dashboard.jsx";
import FoodAddForm from "../components/Food_AddForm.jsx";
import FoodTrackList from "../components/Food_TrackList.jsx";
import WorkoutLogList from "../components/Exercises_LogList.jsx";
import SupplementsList from "../components/Supplements_List.jsx";
import SupplementsAddForm from "../components/Supplements_AddForm.jsx";
import { DAILY_GOALS, sumMacros, kcalFrom, unknownFoods } from "../components/nutrition.js";
import {
  createSupplement,
  deleteSupplement,
  fetchCategories,
  fetchSupplements,
  updateSupplement,
} from "../api.js";
import { STEPS_GOAL, WATER_GOAL_ML } from "../constants.js";


const initialFoods = [
  { id: 1, name: "Chicken breast", quantity: 100, mealLog: "breakfast" },
  { id: 2, name: "10% fat ground beef", quantity: 150, mealLog: "lunch" },
  { id: 3, name: "Salmon fillet", quantity: 120, mealLog: "dinner" },
  { id: 4, name: "Eggs", quantity: 60, mealLog: "snack 1" },
  { id: 5, name: "Broccoli", quantity: 200, mealLog: "snack 2" },
  { id: 6, name: "Spinach", quantity: 180, mealLog: "snack 3" },
  { id: 7, name: "Carrots", quantity: 150, mealLog: "breakfast" },
  { id: 8, name: "Sweet potatoes", quantity: 200, mealLog: "lunch" },
  { id: 9, name: "Quinoa", quantity: 100, mealLog: "dinner" },
  { id: 10, name: "Chocolate protein powder", quantity: 250, mealLog: "snack 1" },
  { id: 11, name: "Greek yogurt", quantity: 150, mealLog: "snack 2" },
  { id: 12, name: "Almonds", quantity: 100, mealLog: "snack 3" }
];

const initialWorkouts = [
  // PUSH
  { id: 1,  exercises: "Barbell Bench Press",        volume: "3x8",  split: "PushWorkout", done: false },
  { id: 2,  exercises: "Incline Dumbbell Press",     volume: "2x10", split: "PushWorkout", done: false },
  { id: 3,  exercises: "Overhead Press",             volume: "3x12", split: "PushWorkout", done: false },
  { id: 4,  exercises: "Cable Fly",                  volume: "3x12", split: "PushWorkout", done: false },
  { id: 5,  exercises: "Lateral Raise",              volume: "3x6",  split: "PushWorkout", done: false },
  { id: 6,  exercises: "Triceps Pushdown",           volume: "3x10", split: "PushWorkout", done: false },
  { id: 7,  exercises: "Overhead Triceps Extension", volume: "3x10", split: "PushWorkout", done: false },
  // PULL
  { id: 8,  exercises: "Pull-Up",                    volume: "2x8",  split: "PullWorkout", done: false },
  { id: 9,  exercises: "Lat Pulldown",               volume: "3x8",  split: "PullWorkout", done: false },
  { id: 10, exercises: "Barbell Row",                volume: "2x10", split: "PullWorkout", done: false },
  { id: 11, exercises: "Seated Cable Row",           volume: "3x12", split: "PullWorkout", done: false },
  { id: 12, exercises: "Face Pull",                  volume: "3x12", split: "PullWorkout", done: false },
  { id: 13, exercises: "Rear Delt Fly",              volume: "3x6",  split: "PullWorkout", done: false },
  { id: 14, exercises: "Barbell Curl",               volume: "3x10", split: "PullWorkout", done: false },
  { id: 15, exercises: "Hammer Curl",                volume: "3x10", split: "PullWorkout", done: false },
  // LEGS
  { id: 16, exercises: "Barbell Squat",              volume: "2x8",  split: "LegsWorkout", done: false },
  { id: 17, exercises: "Romanian Deadlift",          volume: "3x8",  split: "LegsWorkout", done: false },
  { id: 18, exercises: "Leg Press",                  volume: "2x10", split: "LegsWorkout", done: false },
  { id: 19, exercises: "Bulgarian Split Squat",      volume: "3x12", split: "LegsWorkout", done: false },
  { id: 20, exercises: "Leg Extension",              volume: "3x12", split: "LegsWorkout", done: false },
  { id: 21, exercises: "Leg Curl",                   volume: "3x6",  split: "LegsWorkout", done: false },
  { id: 22, exercises: "Calf Raise",                 volume: "3x10", split: "LegsWorkout", done: false },
];

function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function dateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function withDate(lista, key) {
  return lista.map((e) => (e.date ? e : { ...e, date: key }));
}

const EMPTY_DAY = { steps: 0, waterMl: 0 };

function loadList(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function nextId(lista) {
  return lista.reduce((max, e) => Math.max(max, e.id), 0) + 1;
}

function addFood(lista, food) {
  return [...lista, { id: nextId(lista), ...food }];
}

function deleteFood(lista, id) {
  return lista.filter((e) => e.id !== id);
}

export default function HomePage() {
  const [selectedDate, setSelectedDate] = useState(() => new Date());

  const [supplements, setSupplements] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const [dataSupplements, dataCategories] = await Promise.all([
          fetchSupplements(),
          fetchCategories(),
        ]);
        if (!ignore) {
          setSupplements(dataSupplements);
          setCategories(dataCategories);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  async function addSupplement(supplement) {
    const created = await createSupplement(supplement);
    setSupplements((prev) => [created, ...prev]); // cele mai noi primele, ca la server
  }

  async function toggleSupplement(id) {
    const supplement = supplements.find((s) => s.id === id);
    try {
      const updated = await updateSupplement(id, { taken: !supplement.taken });
      setSupplements((prev) => prev.map((s) => (s.id === id ? updated : s)));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeSupplement(id) {
    try {
      await deleteSupplement(id);
      setSupplements((prev) => prev.filter((s) => s.id !== id));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  const prevDay = addDays(selectedDate, -1);
  const nextDay = addDays(selectedDate, 1);
  const dayKey = dateKey(selectedDate);

  function goToPrevDay() {
    setSelectedDate((prev) => addDays(prev, -1));
  }

  function goToNextDay() {
    setSelectedDate((prev) => addDays(prev, 1));
  }

  const [foods, setFoods] = useState(() =>
    withDate(loadList("foods", initialFoods), dateKey(new Date()))
  );

  useEffect(() => {
    try {
      localStorage.setItem("foods", JSON.stringify(foods));
    } catch {
      // stocare indisponibila
    }
  }, [foods]);

  function addMeal(food) {
    setFoods((prev) => addFood(prev, { ...food, date: dayKey }));
  }

  function deleteMeal(id) {
    setFoods((prev) => deleteFood(prev, id));
  }

  const [workouts, setWorkouts] = useState(() =>
    withDate(loadList("workouts", initialWorkouts), dateKey(new Date()))
  );

  useEffect(() => {
    try {
      localStorage.setItem("workouts", JSON.stringify(workouts));
    } catch {
      // stocare indisponibila
    }
  }, [workouts]);

  function addWorkout(workout) {
    setWorkouts((prev) => [...prev, { id: nextId(prev), done: false, date: dayKey, ...workout }]);
  }

  function toggleWorkout(id) {
    setWorkouts((prev) =>
      prev.map((w) => (w.id === id ? { ...w, done: !w.done } : w))
    );
  }

  function deleteWorkout(id) {
    setWorkouts((prev) => prev.filter((w) => w.id !== id));
  }

  const [dailyLog, setDailyLog] = useState(() =>
    loadList("dailyLog", { [dateKey(new Date())]: { steps: 15000, waterMl: 4000 } })
  );

  useEffect(() => {
    try {
      localStorage.setItem("dailyLog", JSON.stringify(dailyLog));
    } catch {
      // stocare indisponibila
    }
  }, [dailyLog]);

  function changeWater(deltaMl) {
    setDailyLog((prev) => {
      const current = prev[dayKey] ?? EMPTY_DAY;
      return { ...prev, [dayKey]: { ...current, waterMl: Math.max(current.waterMl + deltaMl, 0) } };
    });
  }

  function changeSteps(steps) {
    setDailyLog((prev) => {
      const current = prev[dayKey] ?? EMPTY_DAY;
      return { ...prev, [dayKey]: { ...current, steps } };
    });
  }

  const day = dailyLog[dayKey] ?? EMPTY_DAY;
  const dayFoods = foods.filter((f) => f.date === dayKey);
  const dayWorkouts = workouts.filter((w) => w.date === dayKey);

  const macros = sumMacros(dayFoods);
  const kcalEaten = Math.round(kcalFrom(macros));
  const kcalGoal = kcalFrom(DAILY_GOALS);
  const kcalLeft = Math.max(kcalGoal - kcalEaten, 0);
  const missingNutrition = unknownFoods(dayFoods).length;

  return (
    <>
      <Dashboard
        selectedDate={selectedDate}
        prevDay={prevDay}
        nextDay={nextDay}
        onPrevDay={goToPrevDay}
        onNextDay={goToNextDay}
        day={day}
        macros={macros}
        kcalEaten={kcalEaten}
        kcalLeft={kcalLeft}
        kcalGoal={kcalGoal}
        missingNutrition={missingNutrition}
      >
        <FoodAddForm onAdd={addMeal} />
      </Dashboard>

      <SupplementsList
        supplements={supplements}
        loading={loading}
        error={error}
        onToggle={toggleSupplement}
        onDelete={removeSupplement}
      >
        <SupplementsAddForm categories={categories} onSubmit={addSupplement} />
      </SupplementsList>

      <FoodTrackList
        foods={dayFoods}
        onDelete={deleteMeal}
        waterMl={day.waterMl}
        waterGoalMl={WATER_GOAL_ML}
        onWaterChange={changeWater}
      />

      <WorkoutLogList
        workouts={dayWorkouts}
        onAdd={addWorkout}
        onToggle={toggleWorkout}
        onDelete={deleteWorkout}
        steps={day.steps}
        stepsGoal={STEPS_GOAL}
        onStepsChange={changeSteps}
      />
    </>
  );
}