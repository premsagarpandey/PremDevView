import {
  DEVELOPER_FAQS,
  PORTFOLIO_URL,
  GITHUB_PROFILE,
  GITHUB_REPO,
  LINKEDIN_URL,
  INSTAGRAM_URL,
  CREATOR_EMAIL,
  SITE_URL,
} from '../seo/metadata';
import './AboutDeveloperPage.css';

export function AboutDeveloperPage() {
  return (
    <main className="about-dev-page">
      <div className="about-dev-page-inner">
        <header className="about-dev-header-intro">
          <h1 className="about-dev-page-title">About Developer — Prem Sagar Pandey</h1>
          <p className="about-dev-page-subtitle">
            Meet Prem Sagar Pandey, creator of Prem Dev View (PremDevView). Visit his portfolio at{' '}
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">premsagarpandey.is-a.dev</a>, connect, or explore the repository.
          </p>
        </header>

        {/* Developer Profile Card */}
        <section className="about-dev-card">
          <div className="about-dev-header">
            <span className="about-dev-badge">Creator &amp; Developer</span>
            <h2 className="about-dev-name">Prem Sagar Pandey</h2>
            <p className="about-dev-role">
              Full Stack Developer &amp; Creator of <strong>Prem Dev View (PremDevView)</strong>
            </p>
          </div>

          <div className="about-dev-links">
            {/* Personal Website / Portfolio */}
            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="about-pill-btn"
              aria-label="Visit Prem Sagar Pandey's official portfolio website"
            >
              <span className="about-pill-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
              </span>
              <span>premsagarpandey.is-a.dev</span>
            </a>

            {/* Email */}
            <a
              href={`mailto:${CREATOR_EMAIL}`}
              className="about-pill-btn"
              aria-label="Send email to Prem Sagar Pandey"
            >
              <span className="about-pill-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EA4335" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2.5" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <span>{CREATOR_EMAIL}</span>
            </a>

            {/* LinkedIn */}
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="about-pill-btn"
              aria-label="Connect with Prem Sagar Pandey on LinkedIn"
            >
              <span className="about-pill-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25c-.96 0-1.74.78-1.74 1.74s.78 1.74 1.74 1.74 1.74-.78 1.74-1.74-.78-1.74-1.74-1.74Z"/>
                </svg>
              </span>
              <span>Connect on LinkedIn</span>
            </a>

            {/* Instagram */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="about-pill-btn"
              aria-label="Follow Prem Sagar Pandey on Instagram"
            >
              <span className="about-pill-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="url(#ig-grad-dev)" strokeWidth="2"/>
                  <circle cx="12" cy="12" r="4" stroke="url(#ig-grad-dev)" strokeWidth="2"/>
                  <circle cx="17.5" cy="6.5" r="1.2" fill="url(#ig-grad-dev)"/>
                  <defs>
                    <linearGradient id="ig-grad-dev" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FF8800"/>
                      <stop offset="0.5" stopColor="#FF0077"/>
                      <stop offset="1" stopColor="#9900FF"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <span>Follow on Instagram</span>
            </a>

            {/* GitHub */}
            <a
              href={GITHUB_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="about-pill-btn"
              aria-label="View Prem Sagar Pandey's GitHub Profile"
            >
              <span className="about-pill-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </span>
              <span>View GitHub Profile (@premsagarpandey)</span>
            </a>
          </div>
        </section>

        {/* Vision Section */}
        <section className="about-dev-section">
          <h3>The Vision Behind Prem Dev View (PremDevView)</h3>
          <p>
            When building web applications locally on custom development ports, testing responsive layouts inside browser devtool device emulators often feels detached from real user devices. Prem Dev View (PremDevView) was built by <strong>Prem Sagar Pandey</strong> to provide an authentic, hardware-accurate virtual mobile screen with direct localhost streaming and zero friction.
          </p>
        </section>

        {/* Quick Facts Card */}
        <section className="about-dev-section about-dev-facts-card">
          <h3>Developer Overview &amp; Quick Facts</h3>
          <ul className="about-dev-facts-list">
            <li><strong>Developer &amp; Creator:</strong> Prem Sagar Pandey</li>
            <li><strong>Role:</strong> B.Tech CSE Student (BIRT Bhopal) · Google Student Ambassador · Full Stack Developer</li>
            <li><strong>Location:</strong> Bhopal, Madhya Pradesh, India</li>
            <li><strong>Primary Tool:</strong> Prem Dev View (PremDevView) — Localhost Mobile Preview</li>
            <li><strong>Specialization:</strong> Full Stack Web Development, Developer Utilities</li>
            <li><strong>Core Technologies:</strong> React, TypeScript, JavaScript, Vite, Firebase, C++, HTML5, CSS3</li>
            <li><strong>Personal Website (Portfolio):</strong> <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">premsagarpandey.is-a.dev</a></li>
            <li><strong>PremDevView Website:</strong> <a href={`${SITE_URL}/`}>prem-dev-view.vercel.app</a></li>
            <li><strong>Source Code (GitHub):</strong> <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer">github.com/premsagarpandey/PremDevView</a></li>
            <li><strong>GitHub Profile:</strong> <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">github.com/premsagarpandey</a></li>
            <li><strong>LinkedIn:</strong> <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">linkedin.com/in/prem-sagar-pandey</a></li>
            <li><strong>Instagram:</strong> <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">instagram.com/premsagar__1</a></li>
          </ul>
        </section>

        {/* Developer Q&A */}
        <section className="about-dev-section">
          <h3>Frequently Asked Questions</h3>
          <div className="about-dev-faq-list">
            {DEVELOPER_FAQS.map((item) => (
              <div key={item.question} className="about-dev-faq-card">
                <h4>{item.question}</h4>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Connect Callout */}
        <section className="about-dev-section about-dev-connect-card">
          <h3>Let&apos;s Connect &amp; Build Together</h3>
          <p>
            Have ideas, feature requests for Prem Dev View (PremDevView), or opportunities to collaborate? Visit <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">premsagarpandey.is-a.dev</a>, connect on LinkedIn or GitHub, or send an email anytime!
          </p>
        </section>
      </div>
    </main>
  );
}
