import { LANGS, useI18n } from '../i18n';
import type { Lang } from '../i18n/types';

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();

  const change = (next: Lang) => {
    if (next !== lang) setLang(next);
  };

  return (
    <div className="lang-switch" role="group" aria-label={t.nav.languageLabel}>
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          className="lang-switch__btn"
          aria-pressed={code === lang}
          lang={code}
          onClick={() => change(code)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
