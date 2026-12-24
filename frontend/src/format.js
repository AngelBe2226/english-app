// Formato de números en español de España, siempre con punto de miles
// (Intl no agrupa los números de 4 cifras en es-ES: 1000 → "1000").
export const fmtNum = (n) => String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
