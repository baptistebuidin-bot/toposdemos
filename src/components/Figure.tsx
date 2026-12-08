interface FigureProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

export function Figure({ src, alt, caption, className }: FigureProps) {
  return (
    <figure className={className ?? 'engraving'}>
      <img src={src} alt={alt} loading="lazy" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
