import { useState, useCallback, useRef, useEffect } from 'react';
import { validateUrl } from '../utils/urlValidation';

export type PreviewStatus = 'idle' | 'loading' | 'loaded' | 'error';
export type ErrorType = 'invalid-url' | 'connection' | 'iframe-blocked' | 'unknown';

export interface PreviewState {
  url: string;
  currentUrl: string;
  status: PreviewStatus;
  errorType: ErrorType | null;
  errorMessage: string;
  canGoBack: boolean;
  canGoForward: boolean;
}

export interface PreviewActions {
  loadUrl: (input: string) => void;
  reload: () => void;
  goBack: () => void;
  goForward: () => void;
  onIframeLoad: () => void;
  onIframeError: () => void;
  iframeRef: React.RefObject<HTMLIFrameElement | null>;
}

export function usePreview(): [PreviewState, PreviewActions] {
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [reloadKey, setReloadKey] = useState<number>(0);
  const [status, setStatus] = useState<PreviewStatus>('idle');
  const [errorType, setErrorType] = useState<ErrorType | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const loadTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeUrl = historyIndex >= 0 && historyIndex < history.length ? history[historyIndex] : '';

  const reload = useCallback(() => {
    if (!activeUrl) return;

    setStatus('loading');
    setErrorType(null);
    setErrorMessage('');
    setReloadKey(Date.now());

    // Try native reload on same-origin iframe if possible
    try {
      if (iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.location.reload();
      }
    } catch {
      // Cross-origin fallback: reloadKey in src will force reload
    }

    if (loadTimeoutRef.current) {
      clearTimeout(loadTimeoutRef.current);
    }
    loadTimeoutRef.current = setTimeout(() => {
      setStatus((prev) => (prev === 'loading' ? 'loaded' : prev));
    }, 4000);
  }, [activeUrl]);

  const loadUrl = useCallback(
    (input: string) => {
      const result = validateUrl(input);
      if (!result.valid) {
        setStatus('error');
        setErrorType('invalid-url');
        setErrorMessage(result.error || 'Please enter a valid URL.');
        return;
      }

      const targetUrl = result.url;

      // If already on the same URL, refresh instead of duplicating history entries
      const normalize = (u: string) => u.replace(/\/+$/, '');
      if (activeUrl && normalize(targetUrl) === normalize(activeUrl)) {
        reload();
        return;
      }

      setHistory((prev) => {
        // Truncate forward history if navigating from an earlier point
        const nextHistory = prev.slice(0, historyIndex + 1);
        nextHistory.push(targetUrl);
        return nextHistory;
      });
      setHistoryIndex(historyIndex + 1);

      setStatus('loading');
      setErrorType(null);
      setErrorMessage('');
      setReloadKey(0);

      if (loadTimeoutRef.current) {
        clearTimeout(loadTimeoutRef.current);
      }
      loadTimeoutRef.current = setTimeout(() => {
        setStatus((prev) => (prev === 'loading' ? 'loaded' : prev));
      }, 4000);
    },
    [activeUrl, historyIndex, reload]
  );

  const goBack = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex((prev) => Math.max(0, prev - 1));
      setStatus('loading');
      setReloadKey(Date.now());

      if (loadTimeoutRef.current) {
        clearTimeout(loadTimeoutRef.current);
      }
      loadTimeoutRef.current = setTimeout(() => {
        setStatus((prev) => (prev === 'loading' ? 'loaded' : prev));
      }, 4000);
    }
  }, [historyIndex]);

  const goForward = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex((prev) => Math.min(history.length - 1, prev + 1));
      setStatus('loading');
      setReloadKey(Date.now());

      if (loadTimeoutRef.current) {
        clearTimeout(loadTimeoutRef.current);
      }
      loadTimeoutRef.current = setTimeout(() => {
        setStatus((prev) => (prev === 'loading' ? 'loaded' : prev));
      }, 4000);
    }
  }, [historyIndex, history.length]);

  const onIframeLoad = useCallback(() => {
    if (loadTimeoutRef.current) {
      clearTimeout(loadTimeoutRef.current);
    }
    if (activeUrl) {
      setStatus('loaded');
    }
  }, [activeUrl]);

  const onIframeError = useCallback(() => {
    if (loadTimeoutRef.current) {
      clearTimeout(loadTimeoutRef.current);
    }
    setStatus('error');
    setErrorType('iframe-blocked');
    setErrorMessage("This website's security policy prevents embedded previews.");
  }, []);

  useEffect(() => {
    return () => {
      if (loadTimeoutRef.current) {
        clearTimeout(loadTimeoutRef.current);
      }
    };
  }, []);

  // Compute final iframe URL: append cache buster key only if reload was explicitly triggered
  const iframeSrc = activeUrl
    ? reloadKey > 0
      ? `${activeUrl}${activeUrl.includes('?') ? '&' : '?'}_pdv_r=${reloadKey}`
      : activeUrl
    : '';

  return [
    {
      url: activeUrl,
      currentUrl: iframeSrc,
      status,
      errorType,
      errorMessage,
      canGoBack: historyIndex > 0,
      canGoForward: historyIndex < history.length - 1,
    },
    {
      loadUrl,
      reload,
      goBack,
      goForward,
      onIframeLoad,
      onIframeError,
      iframeRef,
    },
  ];
}
