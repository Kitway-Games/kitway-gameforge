/** Lightweight i18n dictionary helper supporting English & Arabic RTL directionality. */
export type SupportedLocale = 'en' | 'ar';

export function getTextDirection(locale: SupportedLocale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export class LocaleManager {
  private locale: SupportedLocale;

  constructor(
    private readonly dictionaries: Record<SupportedLocale, Record<string, string>>,
    initial: SupportedLocale = 'en',
  ) {
    this.locale = initial;
  }

  get current(): SupportedLocale {
    return this.locale;
  }

  get dir(): 'ltr' | 'rtl' {
    return getTextDirection(this.locale);
  }

  setLocale(locale: SupportedLocale): void {
    this.locale = locale;
  }

  t(key: string): string {
    return this.dictionaries[this.locale]?.[key] ?? this.dictionaries.en?.[key] ?? key;
  }
}
