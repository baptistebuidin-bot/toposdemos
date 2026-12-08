import { images } from '../config';
import { useI18n } from '../i18n';
import { Figure } from '../components/Figure';
import { PdfLink } from '../components/PdfLink';

export function Activities() {
  const { t } = useI18n();
  const { activities } = t;

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>{activities.title}</h1>
          <p className="lede">{activities.lead}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container split">
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            {activities.timelineTitle}
          </h2>
          <ol className="timeline">
            {activities.timeline.map((entry) => (
              <li key={entry.year}>
                <span className="timeline__year">{entry.year}</span>
                {entry.label}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <article className="event" id={activities.seminar2025.id} aria-labelledby="seminar-title">
        <div className="container split">
          <div>
            <div className="event__meta">
              <span>{activities.seminar2025.date}</span>
              <span>{activities.seminar2025.venue}</span>
            </div>
            <h2 id="seminar-title">{activities.seminar2025.title}</h2>
            {activities.seminar2025.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <h3 className="subhead">{activities.seminar2025.axesTitle}</h3>
            <ol className="event__axes">
              {activities.seminar2025.axes.map((axis, i) => (
                <li key={i}>{axis}</li>
              ))}
            </ol>
            <h3 className="subhead">{activities.seminar2025.figuresTitle}</h3>
            {activities.seminar2025.figures.map((figure, i) => (
              <p key={i}>{figure}</p>
            ))}
            <h3 className="subhead">{activities.seminar2025.reportTitle}</h3>
            <p>{activities.seminar2025.reportNote}</p>
            <div className="pdf-links">
              {activities.seminar2025.links.map((link) => (
                <PdfLink key={link.resource} label={link.label} resource={link.resource} />
              ))}
            </div>
          </div>
          <aside>
            <Figure
              src={images.athensEngraving}
              alt={activities.athensCaption}
              caption={activities.athensCaption}
            />
          </aside>
        </div>
      </article>

      <article className="event section--alt" id={activities.conference2026.id} aria-labelledby="conference-title">
        <div className="container">
          <div className="event__meta">
            <span>{activities.conference2026.date}</span>
            <span>{activities.conference2026.venue}</span>
          </div>
          <h2 id="conference-title">{activities.conference2026.title}</h2>
          <div className="split">
            <div>
              {activities.conference2026.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <div className="pdf-links">
                {activities.conference2026.links.map((link) => (
                  <PdfLink key={link.resource} label={link.label} resource={link.resource} />
                ))}
              </div>
            </div>
            <div>
              <div className="organiser">
                <h3>
                  {activities.conference2026.keynote.label} — {activities.conference2026.keynote.name}
                </h3>
                <p className="organiser__loc">{activities.conference2026.keynote.topic}</p>
                <p>{activities.conference2026.keynote.bio}</p>
              </div>
            </div>
          </div>
          <h3 className="subhead">
            {activities.conference2026.panel.label}
          </h3>
          <p>{activities.conference2026.panel.intro}</p>
          <div className="people-grid">
            {activities.conference2026.panel.members.map((member) => (
              <div className="person" key={member.name}>
                <span className="person__name">{member.name}</span>
                <span className="person__aff">{member.affiliation}</span>
              </div>
            ))}
          </div>
          <p className="people-note">
            <strong>{activities.conference2026.chairs.label} — </strong>
            {activities.conference2026.chairs.names}
          </p>
          <p className="people-note">
            <strong>{activities.conference2026.acknowledgments.label} — </strong>
            {activities.conference2026.acknowledgments.body}
          </p>
        </div>
      </article>

      <article className="event" id={activities.symposium2026.id} aria-labelledby="symposium-title">
        <div className="container">
          <div className="event__meta">
            <span>{activities.symposium2026.date}</span>
            <span>{activities.symposium2026.venue}</span>
          </div>
          <h2 id="symposium-title">{activities.symposium2026.title}</h2>
          <div className="split">
            <div>
              {activities.symposium2026.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              {activities.symposium2026.extras.map((extra, i) => (
                <p key={i}>{extra}</p>
              ))}
              <div className="pdf-links">
                {activities.symposium2026.links.map((link) => (
                  <PdfLink key={link.resource} label={link.label} resource={link.resource} />
                ))}
              </div>
            </div>
            <aside>
              <Figure
                src={images.tinosEngraving}
                alt={activities.tinosCaption}
                caption={activities.tinosCaption}
              />
            </aside>
          </div>

          <h3 className="subhead">{activities.symposium2026.day1Title}</h3>
          <div>
            {activities.symposium2026.day1Sessions.map((session) => (
              <div className="session" key={session.title}>
                <h4>{session.title}</h4>
                <p>
                  <strong>{session.chair}</strong>
                </p>
                <p>{session.participants}</p>
              </div>
            ))}
          </div>

          <h3 className="subhead">{activities.symposium2026.day2Title}</h3>
          <div>
            {activities.symposium2026.day2Sessions.map((session) => (
              <div className="session" key={session.title}>
                <h4>{session.title}</h4>
                <p>
                  <strong>{session.chair}</strong>
                </p>
                <p>{session.participants}</p>
              </div>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
