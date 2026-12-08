import type { ReactNode } from 'react';

interface SectionHeadingProps {
  id?: string;
  kicker?: string;
  title: string;
  lead?: string | ReactNode;
  invert?: boolean;
}

export function SectionHeading({ id, kicker, title, lead, invert }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      {lead ? <p className="lede" style={invert ? undefined : { maxWidth: '44rem' }}>{lead}</p> : null}
    </header>
  );
}
