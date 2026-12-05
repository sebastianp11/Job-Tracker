// Dates are kept as "YYYY-MM-DD" strings. Strings in this format compare
// correctly with < and >, and they save to AsyncStorage without conversion.
export function getToday(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
