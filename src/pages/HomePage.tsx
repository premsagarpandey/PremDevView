import { usePreview } from '../hooks/usePreview';
import { useViewport } from '../hooks/useViewport';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { PhoneFrame } from '../components/PhoneFrame';
import { UrlInput } from '../components/UrlInput';
import {
  HOME_FAQS,
  PORTFOLIO_URL,
  GITHUB_REPO,
  GITHUB_PROFILE,
  LINKEDIN_URL,
  type Page,
} from '../seo/metadata';
import './HomePage.css';

interface HomePageProps {
  onNavigate?: (page: Page) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [previewState, previewActions] = usePreview();
  const [viewportState, viewportActions] = useViewport();

  // Register keyboard shortcuts: R for rotate orientation
  useKeyboardShortcuts({
    onRotate: viewportActions.toggleOrientation,
  });

  const handleFocusInput = () => {
    const inputEl = document.getElementById('url-input') as HTMLInputElement | null;
    if (inputEl) {
      inputEl.focus();
      inputEl.select();
    }
  };

  const handleHomeClick = () => {
    if (previewState.url) {
      try {
        const parsed = new URL(previewState.url);
        previewActions.loadUrl(parsed.origin);
      } catch {
        handleFocusInput();
      }
    } else {
      handleFocusInput();
    }
  };

  const handleInternalLink = (e: React.MouseEvent<HTMLAnchorElement>, page: Page) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  return (
    <main className="canvas-layout">
      {/* Above-the-fold Virtual Phone Workspace */}
      <section
        className={`canvas-hero ${viewportState.isLandscape ? 'is-landscape' : ''}`}
        aria-label="Prem Dev View Localhost Mobile Simulator"
      >
        {/* Control Hub & Primary Heading */}
        <div className="canvas-control-panel">
          <div className="hero-intro-banner">
            <span className="hero-intro-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
                <path d="M12 18h.01" />
              </svg>
              Localhost Mobile Simulator
            </span>
            <h1 className="hero-intro-heading">Prem Dev View — Localhost Mobile Preview</h1>
            <p className="hero-intro-desc">
              By <strong>Prem Sagar Pandey</strong>. Test localhost &amp; un-deployed web apps in an authentic virtual phone screen.
            </p>
          </div>

          <div className="url-panel-card">
            <UrlInput defaultUrl={previewState.url} onSubmit={(url) => previewActions.loadUrl(url)} />
          </div>

          {/* Action Controls Toolbar */}
          <div className="canvas-actions-row">
            <button
              type="button"
              className="toolbar-action-btn orientation-btn"
              onClick={viewportActions.toggleOrientation}
              title={`Switch to ${viewportState.isLandscape ? 'Portrait' : 'Landscape'} mode (Press R)`}
              aria-label="Toggle device orientation"
            >
              <svg
                className={`rotate-icon ${viewportState.isLandscape ? 'landscape' : ''}`}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
                <path d="M12 18h.01" />
              </svg>
              <span>{viewportState.isLandscape ? 'Portrait' : 'Landscape'}</span>
              <kbd className="shortcut-badge">R</kbd>
            </button>

            <div className="toolbar-nav-group" role="group" aria-label="Preview navigation">
              <button
                type="button"
                className="toolbar-icon-btn"
                onClick={previewActions.goBack}
                disabled={!previewState.canGoBack}
                title="Go Back"
                aria-label="Go Back in Preview"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <button
                type="button"
                className="toolbar-icon-btn"
                onClick={previewActions.goForward}
                disabled={!previewState.canGoForward}
                title="Go Forward"
                aria-label="Go Forward in Preview"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <button
                type="button"
                className="toolbar-icon-btn reload-btn"
                onClick={previewActions.reload}
                title="Reload Preview"
                aria-label="Reload Preview"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 2v6h-6" />
                  <path d="M3 12a9 9 0 0 1 15.55-6.36L21 8" />
                  <path d="M3 22v-6h6" />
                  <path d="M21 12a9 9 0 0 1-15.55 6.36L3 16" />
                </svg>
              </button>
            </div>

            <div className="dimension-badge" title="Active viewport resolution">
              {viewportState.dimensions.width} × {viewportState.dimensions.height}
            </div>
          </div>

          <p className="hero-scroll-hint">
            <a href="#prem-dev-view-guide">Features, How-To &amp; FAQ ↓</a>
          </p>
        </div>

        {/* Main Phone Canvas Area */}
        <section className="canvas-phone" aria-label="Interactive Phone Preview">
          <PhoneFrame
            dimensions={viewportState.dimensions}
            isLandscape={viewportState.isLandscape}
            status={previewState.status}
            currentUrl={previewState.currentUrl}
            errorType={previewState.errorType}
            errorMessage={previewState.errorMessage}
            iframeRef={previewActions.iframeRef}
            onIframeLoad={previewActions.onIframeLoad}
            onIframeError={previewActions.onIframeError}
            onAddressBarClick={handleFocusInput}
            onReload={previewActions.reload}
            onHome={handleHomeClick}
          />
        </section>

        {/* Helpful Desktop Tip Banner on Mobile */}
        <div className="mobile-desktop-notice">
          <div className="notice-icon" aria-hidden="true">💡</div>
          <div className="notice-content">
            <h2>Pro Tip for Developers</h2>
            <p>
              Open <strong>Prem Dev View</strong> on your desktop browser alongside VS Code / terminal to preview live hot reload for <code>localhost:3000</code>, <code>5173</code>, or <code>5500</code>!
            </p>
          </div>
        </div>
      </section>

      {/* Crawlable Documentation, Capabilities & FAQ Section for Developers, Search Engines & AI Answers */}
      <article id="prem-dev-view-guide" className="home-overview-section" aria-label="About Prem Dev View and Documentation">
        <div className="home-overview-inner">
          <section className="home-overview-block">
            <h2>What is Prem Dev View (PremDevView)?</h2>
            <p>
              <strong>Prem Dev View</strong> (also written as <strong>PremDevView</strong> or <strong>premdev view</strong>) is a free, open-source developer utility created by Full Stack Developer <strong>Prem Sagar Pandey</strong>. It allows web developers and frontend engineers to preview and test <strong>localhost servers</strong> and <strong>un-deployed web applications</strong> inside an authentic, hardware-accurate virtual smartphone frame directly in the browser.
            </p>
            <p>
              Unlike standard browser developer tools that simply shrink a desktop viewport, Prem Dev View renders your active local server inside a dedicated Android-style smartphone bezel with mobile proportions, Portrait and Landscape rotation, preview history controls, and 100% client-side privacy—requiring zero extensions, zero logins, and zero external tunneling.
            </p>
          </section>

          <section className="home-overview-block">
            <h2>Key Features &amp; Supported Localhost Environments</h2>
            <div className="home-features-grid">
              <div className="home-feature-card">
                <h3>Direct Localhost Streaming</h3>
                <p>
                  Enter full URLs (<code>http://localhost:5173</code>), short ports (<code>3000</code>, <code>:5500</code>), Live Server links (<code>127.0.0.1:5500</code>), or LAN Wi-Fi IPs (<code>192.168.x.x</code>) for instant previewing.
                </p>
              </div>
              <div className="home-feature-card">
                <h3>Framework Agnostic</h3>
                <p>
                  Works seamlessly with React, Vite (<code>5173</code>), Next.js (<code>3000</code>), Vue, Angular, VS Code Live Server (<code>5500</code>), Node.js, Express, and Python Flask/Django (<code>5000</code> / <code>8000</code>).
                </p>
              </div>
              <div className="home-feature-card">
                <h3>Instant Orientation &amp; History</h3>
                <p>
                  Switch between Portrait (<code>390 × 844</code>) and Landscape (<code>844 × 390</code>) with one click or press <kbd>R</kbd>, and use Back, Forward, Home, and Reload controls.
                </p>
              </div>
              <div className="home-feature-card">
                <h3>100% Client-Side Privacy</h3>
                <p>
                  All preview traffic stays strictly inside your browser on your own machine—no telemetry, no ads, and no proxy servers intercepting your code.
                </p>
              </div>
            </div>
          </section>

          <section className="home-overview-block">
            <h2>How to Preview Localhost on Mobile with Prem Dev View</h2>
            <ol className="home-steps-list">
              <li>
                <strong>Start your local dev server:</strong> Run <code>npm run dev</code>, <code>npm start</code>, or VS Code <em>Open with Live Server</em> in your project terminal.
              </li>
              <li>
                <strong>Enter your local URL or port:</strong> Type <code>http://localhost:5173</code>, <code>3000</code>, or click one of the quick port chips (<code>:3000</code>, <code>:5173</code>, <code>:5500</code>, <code>:8080</code>, <code>:8000</code>).
              </li>
              <li>
                <strong>Click Preview and test:</strong> Your local app loads immediately inside the virtual smartphone screen with live hot module reload. Read the full <a href="/how-to" onClick={(e) => handleInternalLink(e, 'how-to')}>How to Use Prem Dev View guide</a> for troubleshooting tips.
              </li>
            </ol>
          </section>

          <section className="home-overview-block">
            <h2>Frequently Asked Questions</h2>
            <div className="home-faq-list">
              {HOME_FAQS.map((item) => (
                <div key={item.question} className="home-faq-card">
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <footer className="home-overview-footer">
            <div className="home-footer-links">
              <a href="/how-to" onClick={(e) => handleInternalLink(e, 'how-to')}>How to Use Guide</a>
              <a href="/about" onClick={(e) => handleInternalLink(e, 'about')}>Architecture &amp; Compatibility</a>
              <a href="/about-developer" onClick={(e) => handleInternalLink(e, 'about-developer')}>About Prem Sagar Pandey</a>
              <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">Prem Sagar Pandey Website</a>
              <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer">GitHub Repository</a>
              <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">GitHub Profile</a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
            <p className="home-footer-credit">
              <strong>Prem Dev View (PremDevView)</strong> · Open-source localhost mobile preview utility by <strong>Prem Sagar Pandey</strong> ·{' '}
              <a href="/llms.txt">llms.txt</a>
            </p>
          </footer>
        </div>
      </article>
    </main>
  );
}
