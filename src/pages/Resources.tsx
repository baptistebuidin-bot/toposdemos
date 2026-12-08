import { callForContributions } from '../config';
import { useI18n } from '../i18n';
import { PdfLink } from '../components/PdfLink';

export function Resources() {
  const { t } = useI18n();
  const { resources } = t;

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>{resources.title}</h1>
          <p className="lede">{resources.lead}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="resources-cahier">
        <div className="container">
          <div className="cahier">
            <div className="cahier-grid">
              <div>
                <p className="kicker">{resources.cahier.kicker}</p>
                <h2 className="section-title" id="resources-cahier">
                  {resources.cahier.title}
                </h2>
                {resources.cahier.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
                <h3 className="subhead">{resources.cahier.formatsTitle}</h3>
                <ul className="deadlines">
                  {resources.cahier.formats.map((format, i) => (
                    <li key={i}>{format}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="subhead" style={{ marginTop: 0 }}>
                  {resources.cahier.axesTitle}
                </h3>
                <ol className="event__axes">
                  {resources.cahier.axes.map((axis) => (
                    <li key={axis.number}>{axis.title}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--band" aria-labelledby="resources-call">
        <div className="container split">
          <div>
            <h2 className="section-title" id="resources-call">
              {resources.call.title}
            </h2>
            <p className="lede">{resources.call.body}</p>
            <p className="lede" style={{ fontSize: '1rem' }}>
              {resources.call.submissionTitle} —{' '}
              <a href={`mailto:${callForContributions.submissionEmail}`} style={{ color: '#dcebe9' }}>
                {callForContributions.submissionEmail}
              </a>
            </p>
            <p>{resources.call.submissionBody}</p>
            <PdfLink label={resources.call.cta} resource="callForContributions" />
          </div>
          <div>
            <h3 className="subhead" style={{ color: '#9ecdc9', marginTop: 0 }}>
              {resources.call.deadlinesTitle}
            </h3>
            <ul className="deadlines">
              {resources.call.deadlines.map((step) => (
                <li key={step.date}>
                  <span className="date">{step.date}</span>
                  <span>{step.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="resources-library">
        <div className="container">
          <h2 className="section-title" id="resources-library">
            {resources.libraryTitle}
          </h2>
          <p className="lede" style={{ maxWidth: '44rem' }}>
            {resources.libraryLead}
          </p>
          <ul className="resource-list">
            {resources.library.map((item) => (
              <li className="resource-item" key={item.resource}>
                <div>
                  <h3>{item.label}</h3>
                  <p>{item.description}</p>
                </div>
                <div className="resource-item__action">
                  <PdfLink label={t.common.download} resource={item.resource} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
