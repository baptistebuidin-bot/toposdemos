import { useEffect } from 'react';
import { useI18n } from './i18n';
import { useRoute } from './router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Project } from './pages/Project';
import { Activities } from './pages/Activities';
import { Partners } from './pages/Partners';
import { Resources } from './pages/Resources';
import type { Route } from './i18n/types';

const PAGES: Record<Route, () => JSX.Element> = {
  home: Home,
  project: Project,
  activities: Activities,
  partners: Partners,
  resources: Resources,
};

export function App() {
  const { t, lang } = useI18n();
  const { route } = useRoute();

  useEffect(() => {
    const meta = t.meta.pages[route];
    document.title = `${meta.title} — ${t.meta.siteTitle}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', meta.description);
  }, [t, route, lang]);

  const Page = PAGES[route];

  return (
    <>
      <a className="skip-link" href="#main">
        {t.nav.skipToContent}
      </a>
      <p className="demo-notice">{t.common.demoNotice}</p>
      <Header />
      <main id="main">
        <Page />
      </main>
      <Footer />
      <div className="container">
        <a className="back-to-top textlink" href="#main">
          {t.common.backToTop}
        </a>
      </div>
    </>
  );
}
