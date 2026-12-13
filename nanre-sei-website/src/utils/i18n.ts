// src/utils/i18n.ts
// Pure language-mode utilities with Tamil ('ta') as the default language.

export type SiteLang = 'ta' | 'en';

export const DEFAULT_LANG: SiteLang = 'ta';
export const LANG_STORAGE_KEY = 'nanre_sei_lang';

export function resolveInitialLang(stored: string | null | undefined): SiteLang {
  if (stored === 'en' || stored === 'ta') {
    return stored;
  }
  return DEFAULT_LANG;
}

export function getNextLang(current: SiteLang): SiteLang {
  return current === 'ta' ? 'en' : 'ta';
}
