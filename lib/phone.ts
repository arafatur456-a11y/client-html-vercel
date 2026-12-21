/** Normalises a Saudi mobile number (accepts Arabic-Indic digits, spaces, +966/0 prefixes). Returns "05XXXXXXXX" or null. */
export function normalizeSaudiMobile(input: string): string | null {
  const raw = input.replace(/[\s-]/g, "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
  const m = raw.match(/^(?:\+?966|0)?(5\d{8})$/);
  return m ? "0" + m[1] : null;
}
