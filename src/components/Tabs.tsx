import { useRef } from 'react';

export interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface TabsProps<T extends string> {
  ariaLabel: string;
  options: ReadonlyArray<TabOption<T>>;
  activeId: T;
  onChange: (id: T) => void;
  idPrefix: string;
}

export function Tabs<T extends string>({
  ariaLabel,
  options,
  activeId,
  onChange,
  idPrefix,
}: TabsProps<T>) {
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([]);

  return (
    <div className="mc-tabs" role="tablist" aria-label={ariaLabel}>
      {options.map((opt, idx) => {
        const selected = opt.id === activeId;
        return (
          <button
            key={opt.id}
            ref={(el) => {
              buttonsRef.current[idx] = el;
            }}
            id={`${idPrefix}-tab-${opt.id}`}
            type="button"
            role="tab"
            className="mc-tab"
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel-${opt.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(opt.id)}
            onKeyDown={(event) => {
              let nextIdx: number | null = null;
              if (event.key === 'ArrowRight') nextIdx = (idx + 1) % options.length;
              else if (event.key === 'ArrowLeft')
                nextIdx = (idx - 1 + options.length) % options.length;
              else if (event.key === 'Home') nextIdx = 0;
              else if (event.key === 'End') nextIdx = options.length - 1;

              if (nextIdx !== null) {
                event.preventDefault();
                const target = options[nextIdx];
                onChange(target.id);
                buttonsRef.current[nextIdx]?.focus();
              }
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
