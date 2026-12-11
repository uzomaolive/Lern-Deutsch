import generated from "./translations.json";
import { translationOverrides } from "./translations-overrides";

const translations: Record<string, string> = {
  ...(generated as Record<string, string>),
  ...translationOverrides,
};

/**
 * English gloss for a German lesson title or section heading. Returns null
 * when the text is already English or no translation exists, so the UI never
 * shows a duplicate like "Vocabulary (Vocabulary)".
 */
export function englishFor(text: string): string | null {
  const translation = translations[text.trim()]?.trim();
  if (!translation) return null;
  if (translation.toLowerCase() === text.trim().toLowerCase()) return null;
  return translation;
}

export function hasTranslation(text: string): boolean {
  return Boolean(translations[text.trim()]);
}
