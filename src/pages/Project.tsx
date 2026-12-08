import { useI18n } from '../i18n';

export function Project() {
  const { t } = useI18n();
  const { project } = t;

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>{project.title}</h1>
          <p className="lede">{project.lead}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="project-origins">
        <div className="container split">
          <div>
            <h2 className="section-title" id="project-origins">
              {project.origins.title}
            </h2>
            {project.origins.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <div>
            <h2 className="section-title">{project.actors.title}</h2>
            <p className="lede">{project.actors.body}</p>
            <div className="split__aside">
              <p>{project.approach.interdisciplinarity}</p>
              <p>{project.approach.europe}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="project-concepts">
        <div className="container">
          <h2 className="section-title" id="project-concepts">
            {project.concepts.title}
          </h2>
          <div className="concept-pair">
            <div className="concept">
              <span className="concept__term">{project.concepts.topos.term}</span>
              <p>{project.concepts.topos.definition}</p>
            </div>
            <div className="concept">
              <span className="concept__term">{project.concepts.demos.term}</span>
              <p>{project.concepts.demos.definition}</p>
            </div>
          </div>
          <p className="concept-relationship">{project.concepts.relationship}</p>
        </div>
      </section>

      <section className="section section--band section--tight">
        <div className="container-narrow">
          <blockquote className="quote-block">{project.critical.quote}</blockquote>
        </div>
      </section>

      <section className="section" aria-labelledby="project-critical">
        <div className="container-narrow">
          <p>{project.critical.body}</p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="project-axes">
        <div className="container">
          <header>
            <h2 className="section-title" id="project-axes">
              {project.axes.title}
            </h2>
            <p className="lede" style={{ maxWidth: '44rem' }}>
              {project.axes.lead}
            </p>
          </header>
          <div style={{ marginTop: '2rem' }}>
            {project.axes.items.map((axis) => (
              <article className="axis-block" key={axis.number}>
                <div>
                  <span className="axis-block__num" aria-hidden="true">
                    {axis.number}
                  </span>
                </div>
                <div>
                  <h3>{axis.title}</h3>
                  <p>{axis.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
