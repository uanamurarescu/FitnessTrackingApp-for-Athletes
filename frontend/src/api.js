export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Eroare server: ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

export function fetchSupplements() {
  return request("/supplements");
}

export function fetchSupplement(id) {
  return request(`/supplements/${id}`);
}

export function createSupplement(supplement) {
  return request("/supplements", {
    method: "POST",
    body: JSON.stringify(supplement),
  });
}

export function updateSupplement(id, changes) {
  return request(`/supplements/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteSupplement(id) {
  return request(`/supplements/${id}`, { method: "DELETE" });
}

export function fetchCategories() {
  return request("/categories");
}