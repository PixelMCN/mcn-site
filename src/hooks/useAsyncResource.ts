import { useCallback, useEffect, useRef, useState } from 'react';
import type { DataEnvelope, DataSource } from '../types/minecraft';

export type ResourceStatus = 'loading' | 'success' | 'empty' | 'error';

export interface AsyncResourceState<T> {
  status: ResourceStatus;
  data: T | null;
  source: DataSource | null;
  notice?: string;
  fetchedAt: string | null;
  error: string | null;
  refresh: () => void;
}

export function useAsyncResource<T>(
  loader: () => Promise<DataEnvelope<T>>,
  deps: ReadonlyArray<unknown>,
  isEmpty: (value: T) => boolean = (v) => Array.isArray(v) && v.length === 0
): AsyncResourceState<T> {
  const [status, setStatus] = useState<ResourceStatus>('loading');
  const [data, setData] = useState<T | null>(null);
  const [source, setSource] = useState<DataSource | null>(null);
  const [notice, setNotice] = useState<string | undefined>(undefined);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);
  const loaderRef = useRef(loader);
  loaderRef.current = loader;
  const isEmptyRef = useRef(isEmpty);
  isEmptyRef.current = isEmpty;

  const refresh = useCallback(() => {
    setNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    setError(null);

    loaderRef
      .current()
      .then((envelope) => {
        if (cancelled) return;
        setData(envelope.data);
        setSource(envelope.source);
        setNotice(envelope.notice);
        setFetchedAt(envelope.fetchedAt);
        setStatus(isEmptyRef.current(envelope.data) ? 'empty' : 'success');
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Unable to load server data.');
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, nonce]);

  return { status, data, source, notice, fetchedAt, error, refresh };
}
