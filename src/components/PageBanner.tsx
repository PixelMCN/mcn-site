import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageBannerProps {
  title: string;
  lead: string;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  action?: ReactNode;
  compact?: boolean;
}

export function PageBanner({
  title,
  lead,
  image,
  breadcrumbs,
  eyebrow,
  action,
  compact = false,
}: PageBannerProps) {
  return (
    <section className={`page-banner${compact ? ' page-banner--compact' : ''}`}>
      <img
        className="page-banner__img"
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        fetchPriority="high"
        decoding="async"
      />
      <div className="page-banner__scrim" aria-hidden="true" />

      <div className="container page-banner__content">
        <nav aria-label="Breadcrumb">
          <ol className="mc-crumbs">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} aria-current={isLast ? 'page' : undefined}>
                  {crumb.to && !isLast ? <Link to={crumb.to}>{crumb.label}</Link> : crumb.label}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="page-banner__row">
          <div className="page-banner__copy">
            {eyebrow ? <span className="mc-eyebrow">{eyebrow}</span> : null}
            <h1>{title}</h1>
            <p className="page-banner__lead">{lead}</p>
          </div>
          {action ? <div className="page-banner__action">{action}</div> : null}
        </div>
      </div>
    </section>
  );
}
