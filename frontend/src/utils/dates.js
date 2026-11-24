
export function dateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function todayKey() {
  return dateKey(new Date());
}


export function parseKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDaysKey(key, n) {
  const d = parseKey(key);
  d.setDate(d.getDate() + n);
  return dateKey(d);
}


export function weekStartKey(key) {
  const d = parseKey(key);
  const fromMonday = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - fromMonday);
  return dateKey(d);
}


export function weekTitle(startKey) {
  const a = parseKey(startKey);
  const b = parseKey(addDaysKey(startKey, 6));
  const dm = (d) => `${d.getDate()}/${d.getMonth() + 1}`;
  if (a.getFullYear() !== b.getFullYear()) {
    return `Week ${dm(a)}/${a.getFullYear()}-${dm(b)}/${b.getFullYear()}`;
  }
  if (a.getMonth() !== b.getMonth()) {
    return `Week ${dm(a)}-${dm(b)}/${b.getFullYear()}`;
  }
  return `Week ${a.getDate()}-${b.getDate()}/${b.getMonth() + 1}/${b.getFullYear()}`;
}


export function shortDay(key) {
  const d = parseKey(key);
  const name = d.toLocaleDateString("en-GB", { weekday: "short" });
  return `${name}, ${d.getDate()}/${d.getMonth() + 1}`;
}


export function longDay(key) {
  return parseKey(key).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}


export function groupByDay(items) {
  const groups = {};
  for (const item of items) {
    (groups[item.date] ??= []).push(item);
  }
  return Object.keys(groups)
    .sort()
    .reverse()
    .map((key) => ({ key, items: groups[key] }));
}


export function groupByWeek(items) {
  const groups = {};
  for (const item of items) {
    (groups[weekStartKey(item.date)] ??= []).push(item);
  }
  return Object.keys(groups)
    .sort()
    .reverse()
    .map((start) => ({
      start,
      items: [...groups[start]].sort((x, y) => x.date.localeCompare(y.date)),
    }));
}