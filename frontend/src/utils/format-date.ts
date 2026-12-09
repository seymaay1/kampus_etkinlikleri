// API: "15-10-2026" -> kutu: "2026-10-15"
export function apiToInput(date: string): string {
  const [g, a, y] = date.split("-");
  return `${y}-${a}-${g}`;
}

// kutu: "2026-10-15" -> API: "15-10-2026"
export function inputToApi(date: string): string {
  const [y, a, g] = date.split("-");
  return `${g}-${a}-${y}`;
}

// Ekranda: "15 Ekim 2026" (API biçiminden)
export function formatDate(date: string): string {
  return new Date(`${apiToInput(date)}T00:00:00`).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}