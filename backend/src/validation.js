export const MEALS = ["breakfast", "lunch", "dinner", "snack 1", "snack 2", "snack 3"];
const NAME_MAX = 60;
const DOSE_MAX = 20;
const TEXT_MAX = 100;

const DOSE_PATTERN = /^\d+([.,]\d+)?\s?(g|mg|mcg|iu|ml)$/i;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;


function optionalText(body, field, erori, date) {
  if (body[field] === undefined) return;
  if (typeof body[field] !== "string") {
    erori.push(`${field} must be text`);
  } else if (body[field].trim().length > TEXT_MAX) {
    erori.push(`${field} can have at most ${TEXT_MAX} characters`);
  } else {
    date[field] = body[field].trim();
  }
}


export function validateSupplement(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.name !== undefined) {
    if (typeof body.name !== "string" || body.name.trim() === "") {
      erori.push("name is required");
    } else if (body.name.trim().length > NAME_MAX) {
      erori.push(`name can have at most ${NAME_MAX} characters`);
    } else {
      date.name = body.name.trim();
    }
  }

  if (!partial || body.dose !== undefined) {
    if (typeof body.dose !== "string" || body.dose.trim() === "") {
      erori.push("dose is required");
    } else if (body.dose.trim().length > DOSE_MAX) {
      erori.push(`dose can have at most ${DOSE_MAX} characters`);
    } else if (!DOSE_PATTERN.test(body.dose.trim())) {
      erori.push("dose must be a number and a unit (g, mg, mcg, IU, ml), for example 5 g");
    } else {
      date.dose = body.dose.trim();
    }
  }

  if (!partial || body.mealLog !== undefined) {
    const meal = body.mealLog ?? "breakfast";
    if (!MEALS.includes(meal)) {
      erori.push(`mealLog must be one of: ${MEALS.join(", ")}`);
    } else {
      date.mealLog = meal;
    }
  }

  if (body.taken !== undefined) {
    if (typeof body.taken !== "boolean") {
      erori.push("taken must be true or false");
    } else {
      date.taken = body.taken;
    }
  } else if (!partial) {
    date.taken = false;
  }

  optionalText(body, "role", erori, date);
  optionalText(body, "brand", erori, date);

  if (body.startDate !== undefined) {
    if (body.startDate !== "" && (typeof body.startDate !== "string" || !DATE_PATTERN.test(body.startDate))) {
      erori.push("startDate must have the format YYYY-MM-DD");
    } else {
      date.startDate = body.startDate;
    }
  }

  return { erori, date };
}


export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}