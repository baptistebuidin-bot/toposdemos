import { contact, isPlaceholder, panteion, protagoras, socialLinks } from '../config';
import { useI18n } from '../i18n';
import { ExternalLink } from './ExternalLink';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Footer() {
  const { t } = useI18n();

  const sections = [
    { key: 'home' as const, href: '#/' },
    { key: 'project' as const, href: '#/project' },
    { key: 'activities' as const, href: '#/activities' },
    { key: 'partners' as const, href: '#/partners' },
    { key: 'resources' as const, href: '#/resources' },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-brand__name">
              TOPOS &amp; DEMOS
            </p>
            <p>{t.footer.tagline}</p>
          </div>

          <div>
            <h2>{t.footer.institutionsTitle}</h2>
            <ul>
              <li>
                <ExternalLink href={panteion.website}>{t.partners.organisers[0].name}</ExternalLink>
              </li>
              <li>
                <ExternalLink href={protagoras.website}>{t.partners.organisers[1].name}</ExternalLink>
              </li>
            </ul>
            {socialLinks.length > 0 ? (
              <>
                <h2>{t.footer.linksTitle}</h2>
                <ul>
                  {socialLinks.map((link) => (
                    <li key={link.platform}>
                      <ExternalLink href={link.url}>{link.platform}</ExternalLink>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>

          <div>
            <h2>{t.footer.sectionsTitle}</h2>
            <ul>
              {sections.map(({ key, href }) => (
                <li key={key}>
                  <a href={href}>{t.nav[key]}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>{t.footer.contactTitle}</h2>
            {isPlaceholder(contact.email) ? (
              <p>{t.footer.contactEmailPending}</p>
            ) : (
              <p>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            )}
            <h2>{t.footer.languageTitle}</h2>
            <LanguageSwitcher />
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
}
