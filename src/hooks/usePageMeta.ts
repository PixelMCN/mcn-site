import { useEffect } from 'react';
import { NETWORK_CONFIG } from '../config/network';

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title.includes(NETWORK_CONFIG.shortName)
      ? title
      : `${title} | ${NETWORK_CONFIG.brandName}`;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
}
