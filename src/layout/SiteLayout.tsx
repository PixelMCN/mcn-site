import { useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Toast } from '../components/Toast';
import { useClipboard } from '../hooks/useClipboard';
import { NETWORK_CONFIG } from '../config/network';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export interface LayoutContext {
  copiedValue: string | null;
  onCopyAddress: (address: string) => void;
  onNotify: (status: string, detail: string) => void;
}

export function SiteLayout() {
  const { pathname, hash } = useLocation();
  const [toast, setToast] = useState<{ status: string; detail: string } | null>(null);
  const timerRef = useRef<number | null>(null);
  const { copiedValue, copy } = useClipboard(2000);

  const onNotify = useCallback((status: string, detail: string) => {
    setToast({ status, detail });
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const onCopyAddress = useCallback(
    async (address: string) => {
      const ok = await copy(address);
      onNotify(ok ? 'Copied' : 'Selected', address);
    },
    [copy, onNotify]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'auto' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  const ipCopied = copiedValue === NETWORK_CONFIG.serverHost;
  const showCtaBand = pathname === '/' || pathname === '/gamemodes';

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteHeader
        copied={ipCopied}
        onCopyIp={() => void onCopyAddress(NETWORK_CONFIG.serverHost)}
      />

      <main id="main-content" className="app-main">
        <Outlet context={{ copiedValue, onCopyAddress, onNotify } satisfies LayoutContext} />
      </main>

      <SiteFooter
        copied={ipCopied}
        onCopyAddress={(addr) => void onCopyAddress(addr)}
        showCtaBand={showCtaBand}
      />

      <Toast statusLabel={toast?.status ?? null} detailText={toast?.detail ?? null} />
    </div>
  );
}
