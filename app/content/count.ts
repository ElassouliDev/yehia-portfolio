import type { Locale, Plural } from "./types";

/** Picks the right plural form and fills in the number. */
export function count(locale: Locale, forms: Plural, n: number) {
  const form = forms[new Intl.PluralRules(locale).select(n)] ?? forms.other;
  return form.replace("{n}", String(n));
}
