import { CheckIcon, CopyIcon } from './Icons';

interface CopyAddressBarProps {
  address: string;
  label?: string;
  compact?: boolean;
  copied: boolean;
  onCopy: (address: string) => void;
}

export function CopyAddressBar({
  address,
  label,
  compact = false,
  copied,
  onCopy,
}: CopyAddressBarProps) {
  const displayLabel = copied ? 'Copied' : compact ? 'Copy' : 'Copy IP';
  return (
    <button
      type="button"
      className={`mc-copybar${compact ? ' mc-copybar--sm' : ''}${copied ? ' is-copied' : ''}`}
      onClick={() => onCopy(address)}
      aria-label={label ?? `Copy server address ${address}`}
    >
      <span className="mc-copybar__host">{address}</span>
      <span className="mc-copybar__label" aria-live="polite">
        {copied ? <CheckIcon /> : <CopyIcon />}
        <span>{displayLabel}</span>
      </span>
    </button>
  );
}
