import type { ReactNode } from 'react';
import { useI18n } from '../i18n';

interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function ExternalLink({ href, children, className }: ExternalLinkProps) {
  const { t } = useI18n();
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${typeof children === 'string' ? children : ''} ${t.common.externalLinkLabel}`.trim()}
    >
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}
