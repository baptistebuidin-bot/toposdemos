import { partnerSites, panteion, protagoras } from '../config';
import { useI18n } from '../i18n';
import type { PartnerOrg } from '../i18n/types';
import { ExternalLink } from '../components/ExternalLink';

export function Partners() {
  const { t } = useI18n();
  const { partners } = t;

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>{partners.title}</h1>
          <p className="lede">{partners.lead}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="partners-organisers">
        <div className="container">
          <h2 className="section-title" id="partners-organisers">
            {partners.organisersTitle}
          </h2>
          <div className="organiser-grid">
            {partners.organisers.map((organiser) => {
              const logoSrc = organiser.logo === 'panteion' ? panteion.logo : protagoras.logo;
              const site = organiser.siteKey === 'panteion' ? panteion.website : protagoras.website;
              const hasLogo = !logoSrc.startsWith('PLACEHOLDER_');
              return (
                <article className="organiser" key={organiser.logo}>
                  <div className="logo-slot" style={{ minHeight: '5rem' }}>
                    {hasLogo ? <img src={logoSrc} alt={organiser.name} /> : t.common.logoPending}
                  </div>
                  <h3>{organiser.name}</h3>
                  <p className="organiser__loc">{organiser.location}</p>
                  <p>
                    <strong>{organiser.role}</strong>
                  </p>
                  <p>{organiser.description}</p>
                  <p>
                    <ExternalLink href={site}>{site.replace(/^https?:\/\//, '').replace(/\/$/, '')}</ExternalLink>
                  </p>
                </article>
              );
            })}
          </div>
          <p className="people-note">{partners.hierarchyNote}</p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="partners-groups">
        <div className="container">
          <div className="partner-groups">
            <PartnerGroup title={partners.institutionalPartnersTitle} orgs={partners.institutionalPartners} />
            <PartnerGroup title={partners.supportersTitle} orgs={partners.supporters} />
            <PartnerGroup title={partners.localPartnersTitle} orgs={partners.localPartners} />
            <PartnerGroup title={partners.mediaPartnersTitle} orgs={partners.mediaPartners} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="partners-researchers">
        <div className="container">
          <h2 className="section-title" id="partners-researchers">
            {partners.researchersTitle}
          </h2>
          <p className="lede" style={{ maxWidth: '44rem' }}>
            {partners.researchersLead}
          </p>

          <div className="people">
            <h3 className="subhead">{partners.coordinationTitle}</h3>
            <div className="people-grid">
              {partners.coordination.map((person) => (
                <div className="person" key={person.name}>
                  <span className="person__name">{person.name}</span>
                  <span className="person__aff">{person.affiliation}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="people">
            <h3 className="subhead">{partners.contributors2025Title}</h3>
            <div className="people-grid">
              {partners.contributors2025.map((person) => (
                <div className="person" key={person.name}>
                  <span className="person__name">{person.name}</span>
                  <span className="person__aff">{person.affiliation}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="people">
            <h3 className="subhead">{partners.speakers2026Title}</h3>
            <div className="people-grid">
              {partners.speakers2026.map((person) => (
                <div className="person" key={person.name}>
                  <span className="person__name">{person.name}</span>
                  <span className="person__aff">{person.affiliation}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PartnerGroup({ title, orgs }: { title: string; orgs: PartnerOrg[] }) {
  return (
    <div className="partner-group">
      <h3>{title}</h3>
      {orgs.map((org) => {
        const url = partnerSites[org.siteKey] ?? null;
        return (
          <div className="partner-row" key={org.siteKey}>
            <p>
              {url ? <ExternalLink href={url}>{org.name}</ExternalLink> : org.name}
              {org.note ? <span className="note"> — {org.note}</span> : null}
            </p>
          </div>
        );
      })}
    </div>
  );
}
