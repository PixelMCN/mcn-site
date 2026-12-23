import type { ReactNode } from 'react';

interface SectionHeaderProps {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({ id, eyebrow, title, description, action }: SectionHeaderProps) {
  return (
    <div className="section-head">
      <div className="section-head__copy">
        {eyebrow ? <span className="mc-eyebrow">{eyebrow}</span> : null}
        <h2 id={id} className="section-head__title">
          {title}
        </h2>
        {description ? <p className="section-head__desc">{description}</p> : null}
      </div>
      {action ? <div className="section-head__action">{action}</div> : null}
    </div>
  );
}
