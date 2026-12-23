import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

export type ButtonVariant = 'gold' | 'iron' | 'emerald' | 'diamond' | 'redstone' | 'blurple' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  className?: string;
  children: ReactNode;
}

function buildButtonClasses(variant: ButtonVariant, size: ButtonSize, block?: boolean, extra?: string) {
  return [
    'mc-btn',
    `mc-btn--${variant}`,
    size === 'sm' ? 'mc-btn--sm' : '',
    size === 'lg' ? 'mc-btn--lg' : '',
    size === 'icon' ? 'mc-btn--icon' : '',
    block ? 'mc-btn--block' : '',
    extra ?? '',
  ]
    .filter(Boolean)
    .join(' ');
}

export function Button({
  variant = 'iron',
  size = 'md',
  block,
  className,
  type = 'button',
  children,
  ...rest
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buildButtonClasses(variant, size, block, className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'iron',
  size = 'md',
  block,
  className,
  children,
  ...rest
}: BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={buildButtonClasses(variant, size, block, className)} {...rest}>
      {children}
    </a>
  );
}

export function ButtonRouterLink({
  variant = 'iron',
  size = 'md',
  block,
  className,
  children,
  ...rest
}: BaseProps & LinkProps) {
  return (
    <Link className={buildButtonClasses(variant, size, block, className)} {...rest}>
      {children}
    </Link>
  );
}
