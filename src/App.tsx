import { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { HowToUsePage } from './pages/HowToUsePage';
import { AboutDeveloperPage } from './pages/AboutDeveloperPage';
import { useTheme } from './hooks/useTheme';
import { ROUTE_META, buildStructuredData, type Page } from './seo/metadata';

export type { Page };

const pathToPage: Record<string, Page> = {
  '/': 'home',
  '/home': 'home',
  '/how-to': 'how-to',
  '/how-to-use': 'how-to',
  '/about': 'about',
  '/about-developer': 'about-developer',
};

const pageToPath: Record<Page, string> = {
  home: '/',
  'how-to': '/how-to',
  about: '/about',
  'about-developer': '/about-developer',
};

function getInitialPage(fallback: Page = 'home'): Page {
  if (typeof window === 'undefined') return fallback;
  const path = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
  return pathToPage[path] || fallback;
}

function setMetaTag(selector: string, attribute: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attribute, value);
  }
}

interface AppProps {
  initialPage?: Page;
}

function App({ initialPage = 'home' }: AppProps) {
  const [currentPage, setCurrentPage] = useState<Page>(() => getInitialPage(initialPage));
  const { theme, toggleTheme } = useTheme();

  const syncMeta = useCallback((page: Page) => {
    const meta = ROUTE_META[page] || ROUTE_META.home;
    document.title = meta.title;

    setMetaTag('meta[name="title"]', 'content', meta.title);
    setMetaTag('meta[name="description"]', 'content', meta.description);
    setMetaTag('meta[name="keywords"]', 'content', meta.keywords);
    setMetaTag('link[rel="canonical"]', 'href', meta.canonical);

    setMetaTag('meta[property="og:type"]', 'content', meta.ogType);
    setMetaTag('meta[property="og:url"]', 'content', meta.canonical);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.description);

    setMetaTag('meta[name="twitter:url"]', 'content', meta.canonical);
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description);

    const ldScript = document.getElementById('premdevview-jsonld');
    if (ldScript) {
      ldScript.textContent = JSON.stringify(buildStructuredData(page));
    }
  }, []);

  const handleNavigate = useCallback(
    (page: string) => {
      const targetPage = (pathToPage[page] || page) as Page;
      const validPage: Page = ROUTE_META[targetPage] ? targetPage : 'home';
      setCurrentPage(validPage);
      const targetPath = pageToPath[validPage] || '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ page: validPage }, '', targetPath);
      }
      syncMeta(validPage);
      window.scrollTo(0, 0);
    },
    [syncMeta]
  );

  // Normalize alias routes (/home, /how-to-use) and handle browser history navigation
  useEffect(() => {
    const normalizedPath = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
    const matched = pathToPage[normalizedPath];
    if (matched) {
      const canonicalPath = pageToPath[matched];
      if (normalizedPath !== canonicalPath) {
        window.history.replaceState({ page: matched }, '', canonicalPath);
      }
    }

    const handlePopState = () => {
      const path = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
      const matchedPage = pathToPage[path] || 'home';
      setCurrentPage(matchedPage);
      syncMeta(matchedPage);
    };

    window.addEventListener('popstate', handlePopState);
    syncMeta(currentPage);

    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentPage, syncMeta]);

  return (
    <div className="app-layout">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <div className="app-content">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'how-to' && <HowToUsePage />}
        {currentPage === 'about-developer' && <AboutDeveloperPage />}
      </div>
    </div>
  );
}

export default App;
