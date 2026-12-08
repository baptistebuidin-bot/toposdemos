import { useState } from 'react';
import { useI18n } from '../i18n';
import { useRoute } from '../router';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header() {
  const { t } = useI18n();
  const { route } = useRoute();
  const [open, setOpen] = useState(false);

  const items = [
    { key: 'home' as const, href: '#/' },
    { key: 'project' as const, href: '#/project' },
    { key: 'activities' as const, href: '#/activities' },
    { key: 'partners' as const, href: '#/partners' },
    { key: 'resources' as const, href: '#/resources' },
  ];

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#/" className="brand" onClick={close}>
          <span className="brand__name">
            TOPOS <span>&amp;</span> DEMOS
          </span>
          <span className="brand__tag">{t.nav.project}</span>
        </a>

        <div className="header-tools">
          <nav className={`site-nav${open ? ' is-open' : ''}`} aria-label={t.meta.siteTitle}>
            {items.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                aria-current={route === key ? 'page' : undefined}
                onClick={close}
              >
                {t.nav[key]}
              </a>
            ))}
          </nav>
          <LanguageSwitcher />
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.nav.closeMenu : t.nav.openMenu}
          </button>
        </div>
      </div>
    </header>
  );
}
