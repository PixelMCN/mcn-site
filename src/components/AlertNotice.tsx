import { CheckIcon, InfoIcon, WarningIcon } from './Icons';
import { Button, ButtonLink } from './Button';

interface AlertNoticeProps {
  tone: 'gold' | 'emerald' | 'diamond' | 'redstone';
  tag: string;
  title: string;
  body: string;
  emphasis?: boolean;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function AlertNotice({
  tone,
  tag,
  title,
  body,
  emphasis = false,
  actionLabel,
  actionHref,
  onAction,
}: AlertNoticeProps) {
  const Icon = tone === 'emerald' ? CheckIcon : tone === 'redstone' ? WarningIcon : InfoIcon;
  const role = tone === 'redstone' ? 'alert' : tone === 'emerald' ? 'status' : 'note';

  return (
    <div
      className={`mc-alert mc-alert--${tone}${emphasis ? ' mc-alert--emphasis' : ''}`}
      role={role}
    >
      <div className="mc-alert__content">
        <Icon className="mc-alert__icon" />
        <div>
          <div className="mc-alert__header">
            <span className="mc-alert__title">{title}</span>
            <span className="mc-alert__tag">{tag}</span>
          </div>
          <p className="mc-alert__body">{body}</p>
        </div>
      </div>
      {actionLabel && actionHref ? (
        <ButtonLink variant={tone === 'gold' ? 'gold' : 'iron'} size="sm" href={actionHref}>
          {actionLabel}
        </ButtonLink>
      ) : null}
      {actionLabel && !actionHref && onAction ? (
        <Button variant={tone === 'gold' ? 'gold' : 'iron'} size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
