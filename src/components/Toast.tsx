export function Toast({
  statusLabel,
  detailText,
}: {
  statusLabel: string | null;
  detailText: string | null;
}) {
  if (!statusLabel) return null;
  return (
    <div className="mc-toast" role="status" aria-live="polite" aria-atomic="true">
      <span className="mc-toast__status">{statusLabel}</span>
      {detailText ? <span className="mc-toast__value">{detailText}</span> : null}
    </div>
  );
}
