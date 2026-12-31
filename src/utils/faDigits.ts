/** Render Latin digits with Persian (Extended Arabic-Indic) glyphs for RTL UI copy. */
export const toFaDigits = (value: number | string): string =>
  String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
