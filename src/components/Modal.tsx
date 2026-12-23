import { useEffect, useRef, type ReactNode } from 'react';
import { CloseIcon } from './Icons';

interface ModalProps {
  open: boolean;
  title: string;
  wide?: boolean;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export function Modal({ open, title, wide = false, onClose, children, footer }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = `modal-title-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={`mc-modal${wide ? ' mc-modal--wide' : ''}`}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="mc-modal__head">
        <h3 id={titleId}>{title}</h3>
        <button
          type="button"
          className="mc-btn mc-btn--iron mc-btn--icon"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <CloseIcon />
        </button>
      </div>
      <div className="mc-modal__body">{children}</div>
      {footer ? <div className="mc-modal__foot">{footer}</div> : null}
    </dialog>
  );
}
