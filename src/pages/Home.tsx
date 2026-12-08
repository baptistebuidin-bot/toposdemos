import { images } from '../config';
import { useI18n } from '../i18n';
import { Figure } from '../components/Figure';

const MILESTONE_ANCHORS: Record<string, string | undefined> = {
  '2025': 'seminar-2025',
  '2026': 'conference-2026',
  '2027': undefined,
};

export function Home() {
  const { t } = useI18n();
  const { home } = t;

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__grid">
            <div>
              <p className="kicker">{home.hero.kicker}</p>
              <h1 className="hero__title">{home.hero.title}</h1>
              <p className="hero__subtitle">{home.hero.subtitle}</p>
              <div className="hero__intro">
                {home.hero.intro.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              <div className="hero__ctas">
                <a className="btn btn--solid" href="#/project">
                  {home.hero.primaryCta}
                </a>
                <a className="btn btn--ghost" href="#/activities">
                  {home.hero.secondaryCta}
                </a>
              </div>
              <p className="hero__organisers">Panteion University · Protagoras – IHECS</p>
            </div>
            <aside>
              <p className="lede">{home.programme.paragraphs[0]}</p>
              <div className="split__aside">
                {home.programme.paragraphs.slice(1).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
                <a className="textlink" href="#/project">
                  {home.programme.linkLabel}
                </a>
              </div>
            </aside>
          </div>
        </div>
        <div className="container hero__figure">
          <Figure
            src={images.heroEngraving}
            alt={home.hero.caption}
            caption={home.hero.caption}
            className="engraving"
          />
        </div>
      </section>

      <section className="section" aria-labelledby="home-axes">
        <div className="container">
          <header>
            <h2 className="section-title" id="home-axes">
              {home.axes.title}
            </h2>
            <p className="lede" style={{ maxWidth: '44rem' }}>
              {home.axes.lead}
            </p>
          </header>
          <div className="axes-grid">
            {home.axes.items.map((axis) => (
              <article className="axis-card" key={axis.number}>
                <span className="axis-card__num" aria-hidden="true">
                  {axis.number}
                </span>
                <h3>{axis.title}</h3>
                <p>{axis.oneLiner}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: '2rem' }}>
            <a className="textlink" href="#/project">
              {home.axes.linkLabel}
            </a>
          </p>
        </div>
      </section>

      <section className="section section--band" aria-labelledby="home-milestones">
        <div className="container">
          <header>
            <h2 className="section-title" id="home-milestones">
              {home.milestones.title}
            </h2>
            <p className="lede">{home.milestones.lead}</p>
          </header>
          <div className="milestones">
            {home.milestones.items.map((milestone) => {
              const anchor = MILESTONE_ANCHORS[milestone.year];
              const href = `#/${milestone.linkTo === 'home' ? '' : milestone.linkTo}${anchor ? `/${anchor}` : ''}`;
              return (
                <article className="milestone" key={milestone.year}>
                  <span className="milestone__year" aria-hidden="true">
                    {milestone.year}
                  </span>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                  <a href={href}>{milestone.linkLabel}</a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="home-news">
        <div className="container news-grid">
          <div>
            <p className="kicker">{home.news.kicker}</p>
            <h2 className="section-title" id="home-news">
              {home.news.title}
            </h2>
            {home.news.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <aside className="news-cta">
            <p className="lede" style={{ fontSize: '1.05rem' }}>
              {t.resources.call.title}
            </p>
            <a className="btn btn--solid" href="#/resources">
              {home.news.cta}
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
