import { isPlaceholder, pdfResources } from '../config';
import { useI18n } from '../i18n';
import type { EventLink, ResourceItem } from '../i18n/types';

type ResourceKey = EventLink['resource'];

function useResourceHref(key: ResourceKey): string | null {
  const { url } = pdfResources[key];
  return isPlaceholder(url) ? null : url;
}

export function PdfLink({ label, resource }: { label: string; resource: ResourceKey }) {
  const { t } = useI18n();
  const href = useResourceHref(resource);

  if (!href) {
    return (
      <span className="pending-link" role="note">
        {label} — {t.common.pdfLinkPending}
      </span>
    );
  }

  return (
    <a className="btn btn--ghost" href={href} target="_blank" rel="noopener noreferrer">
      {label} <span aria-hidden="true">↓</span>
    </a>
  );
}

export function PdfLinkFromEventLink({ link }: { link: EventLink }) {
  return <PdfLink label={link.label} resource={link.resource} />;
}

export function PdfLinkFromResourceItem({ item }: { item: ResourceItem }) {
  return <PdfLink label={item.label} resource={item.resource} />;
}
