import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BRAND_LOGO } from '../assets/media';
import { Button } from '../components/Button';
import { CheckIcon, CloseIcon, CopyIcon, MenuIcon } from '../components/Icons';
import { NETWORK_CONFIG } from '../config/network';

const NAV_LINKS = [
  { to: '/leaderboards', label: 'Leaderboards' },
  { to: '/store', label: 'Store' },
  { to: '/vote', label: 'Vote' },
  { to: '/community', label: 'Community' },
  { to: '/rules', label: 'Rules' },
  { to: '/support', label: 'Support' },
] as const;

interface SiteHeaderProps {
  copied: boolean;
  onCopyIp: () => void;
}

export function SiteHeader({ copied, onCopyIp }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    const media = window.matchMedia('(min-width: 1041px)');
    const onMediaChange = () => {
      if (media.matches) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    media.addEventListener('change', onMediaChange);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      media.removeEventListener('change', onMediaChange);
    };
  }, [menuOpen]);

  const headerClass = [
    'site-header',
    isHome ? 'site-header--overlay' : '',
    isHome && (scrolled || menuOpen) ? 'is-scrolled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={headerClass}>
      <div className="container site-header__inner">
        <Link className="site-brand" to="/" aria-label={`${NETWORK_CONFIG.brandName} home`}>
          <img
            className="site-brand__logo"
            src={BRAND_LOGO.src}
            width={BRAND_LOGO.width}
            height={BRAND_LOGO.height}
            alt={BRAND_LOGO.alt}
          />
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `site-nav__link${isActive ? ' is-active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          <Button
            variant={copied ? 'emerald' : 'gold'}
            size="sm"
            className="site-header__copy-btn"
            onClick={onCopyIp}
            aria-label={`Copy server IP ${NETWORK_CONFIG.serverHost}`}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
            <span>{copied ? 'Copied' : 'Copy IP'}</span>
          </Button>

          <button
            ref={triggerRef}
            type="button"
            className="mc-btn mc-btn--iron mc-btn--sm site-header__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-drawer"
        className={`site-drawer${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile"
      >
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          Home
        </NavLink>
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? 'is-active' : undefined)}
          >
            {link.label}
          </NavLink>
        ))}
        <div className="site-drawer__foot">
          <Button
            variant={copied ? 'emerald' : 'gold'}
            block
            onClick={() => {
              onCopyIp();
              setMenuOpen(false);
            }}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
            <span>{copied ? 'Copied' : `Copy ${NETWORK_CONFIG.serverHost}`}</span>
          </Button>
        </div>
      </nav>
    </header>
  );
}
