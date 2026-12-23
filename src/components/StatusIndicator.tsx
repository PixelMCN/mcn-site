import type { ServiceState } from '../types/minecraft';

const STATE_LABEL: Record<ServiceState, string> = {
  online: 'Online',
  maintenance: 'Maintenance',
  offline: 'Offline',
  unavailable: 'Status unavailable',
};

export function StatusIndicator({
  state,
  label,
}: {
  state: ServiceState;
  label?: string;
}) {
  const text = label ?? STATE_LABEL[state];
  return (
    <span className={`mc-state mc-state--${state}`}>
      <span className={`mc-dot mc-dot--${state}`} aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
}
