export type Page = 'home' | 'about' | 'how-to' | 'about-developer';

export const SITE_URL = 'https://prem-dev-view.vercel.app';
export const SITE_NAME = 'PremDevView';
export const BRAND_SPACED = 'Prem Dev View';
export const CREATOR_NAME = 'Prem Sagar Pandey';
export const CREATOR_EMAIL = 'premsagarpandey.cs@gmail.com';
export const PORTFOLIO_URL = 'https://premsagarpandey.is-a.dev/';
export const GITHUB_PROFILE = 'https://github.com/premsagarpandey';
export const GITHUB_REPO = 'https://github.com/premsagarpandey/PremDevView';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/prem-sagar-pandey-2b0022382/';
export const INSTAGRAM_URL = 'https://www.instagram.com/premsagar__1/';
export const LOGO_URL = `${SITE_URL}/logo.png`;

export interface RouteMeta {
  page: Page;
  path: string;
  outFile: string;
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogType: string;
  breadcrumbName: string;
}

export const ROUTE_META: Record<Page, RouteMeta> = {
  home: {
    page: 'home',
    path: '/',
    outFile: 'index.html',
    title: 'Prem Dev View (PremDevView) — Free Localhost Mobile Preview Tool',
    description:
      'Prem Dev View (PremDevView) by Prem Sagar Pandey is a free browser tool for local host mobile preview. Preview localhost:3000, 5173, 5500, and un-deployed web apps in an authentic virtual smartphone screen with live hot reload and landscape rotation.',
    keywords:
      'prem dev view, Prem Dev View, PremDevView, premdev view, premdevview, local host mobile preview, localhost mobile preview, localhost phone preview, test localhost on mobile, preview localhost website on phone, undeployed website mobile preview, virtual smartphone simulator, Prem Sagar Pandey',
    canonical: `${SITE_URL}/`,
    ogType: 'website',
    breadcrumbName: 'Home',
  },
  'how-to': {
    page: 'how-to',
    path: '/how-to',
    outFile: 'how-to.html',
    title: 'How to Use Prem Dev View (PremDevView) — Localhost Mobile Preview Guide',
    description:
      'Step-by-step developer guide for Prem Dev View (PremDevView) by Prem Sagar Pandey: preview localhost:3000, 5173, VS Code Live Server (5500), and local network IPs inside a virtual phone viewport.',
    keywords:
      'how to use prem dev view, PremDevView guide, preview localhost on mobile, localhost 3000 mobile view, localhost 5173 phone preview, live server 5500 mobile preview, Prem Sagar Pandey',
    canonical: `${SITE_URL}/how-to`,
    ogType: 'article',
    breadcrumbName: 'How to Use',
  },
  about: {
    page: 'about',
    path: '/about',
    outFile: 'about.html',
    title: 'About Prem Dev View (PremDevView) — Architecture & Compatibility',
    description:
      'Learn about Prem Dev View (PremDevView), engineered by Prem Sagar Pandey: direct localhost streaming, hardware-accurate phone viewport, 100% client-side privacy, and iframe security compatibility.',
    keywords:
      'about prem dev view, about PremDevView, localhost preview architecture, responsive web testing tool, X-Frame-Options compatibility, Prem Sagar Pandey',
    canonical: `${SITE_URL}/about`,
    ogType: 'article',
    breadcrumbName: 'About PremDevView',
  },
  'about-developer': {
    page: 'about-developer',
    path: '/about-developer',
    outFile: 'about-developer.html',
    title: 'Prem Sagar Pandey — Portfolio, Developer & Creator of Prem Dev View (PremDevView)',
    description:
      'Meet Prem Sagar Pandey, Full Stack Developer and creator of Prem Dev View (PremDevView). Visit his official portfolio website at premsagarpandey.is-a.dev or connect via GitHub, LinkedIn, Instagram, and email.',
    keywords:
      'Prem Sagar Pandey, premsagarpandey, premsagarpandey.is-a.dev, Prem Sagar Pandey website, Prem Sagar Pandey portfolio, Prem Dev View creator, PremDevView developer, Full Stack Developer Prem Sagar Pandey',
    canonical: `${SITE_URL}/about-developer`,
    ogType: 'profile',
    breadcrumbName: 'About Developer',
  },
};

export const HOME_FAQS = [
  {
    question: 'What is Prem Dev View (PremDevView)?',
    answer:
      'Prem Dev View (PremDevView) is a free, open-source developer web tool created by Prem Sagar Pandey. It lets web developers preview and test localhost servers (such as localhost:3000, localhost:5173, and 127.0.0.1:5500) and un-deployed web applications inside a realistic virtual smartphone screen with 100% client-side privacy.',
  },
  {
    question: 'Who created Prem Dev View (PremDevView)?',
    answer:
      'Prem Dev View (PremDevView) was created and developed by Full Stack Developer Prem Sagar Pandey to make mobile responsive testing on localhost fast and realistic without deploying code or configuring tunnels.',
  },
  {
    question: 'How do I preview a localhost website on mobile using Prem Dev View?',
    answer:
      'Keep your local development server running in your terminal or editor (for example npm run dev or VS Code Live Server), open https://prem-dev-view.vercel.app/, enter your localhost URL or port number (like 3000 or 5173), and click Preview. Your site loads live inside the virtual phone frame with Portrait/Landscape rotation (R) and navigation controls.',
  },
  {
    question: 'Which frameworks and ports does Prem Dev View support?',
    answer:
      'Prem Dev View supports any local HTTP/HTTPS development server including React, Vite (port 5173), Next.js (port 3000), VS Code Live Server (port 5500), Vue, Angular, Node.js, Python Flask/Django (ports 5000 and 8000), and local Wi-Fi IP addresses such as 192.168.x.x.',
  },
  {
    question: 'Why do some external websites like Google or Instagram fail to load inside the phone preview?',
    answer:
      'Major third-party platforms send X-Frame-Options: DENY or strict Content-Security-Policy frame-ancestors headers that instruct browsers to block iframe embedding. Prem Dev View respects browser security rules and is specifically designed for your own localhost and staging web projects.',
  },
] as const;

export const DEVELOPER_FAQS = [
  {
    question: 'Who is Prem Sagar Pandey?',
    answer:
      'Prem Sagar Pandey is a B.Tech Computer Science student at Bansal Institute of Research & Technology (BIRT), Bhopal, Google Student Ambassador, and Full Stack Developer who created Prem Dev View (PremDevView). His official portfolio website is https://premsagarpandey.is-a.dev/.',
  },
  {
    question: "What is Prem Sagar Pandey's official website and portfolio?",
    answer:
      'Prem Sagar Pandey\'s official personal website and developer portfolio is https://premsagarpandey.is-a.dev/, featuring his projects, skills, and contact details.',
  },
  {
    question: 'Why did Prem Sagar Pandey build Prem Dev View (PremDevView)?',
    answer:
      'To eliminate the friction of testing responsive designs on localhost, offering an authentic virtual smartphone frame, portrait/landscape rotation controls, and direct zero-latency local streaming.',
  },
  {
    question: 'How can I collaborate or reach out to Prem Sagar Pandey?',
    answer:
      'You can visit his website at https://premsagarpandey.is-a.dev/, reach out via email at premsagarpandey.cs@gmail.com, or connect through LinkedIn, Instagram, and GitHub (@premsagarpandey).',
  },
] as const;

function buildBaseNodes() {
  return [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: CREATOR_NAME,
      alternateName: ['Prem Sagar', 'Prem Pandey', 'premsagarpandey'],
      jobTitle: 'B.Tech CSE Student & Full Stack Developer',
      description:
        'Prem Sagar Pandey is a B.Tech Computer Science student at Bansal Institute of Research & Technology (BIRT), Bhopal, Google Student Ambassador, and creator of Prem Dev View (PremDevView). Official portfolio website: https://premsagarpandey.is-a.dev/.',
      url: PORTFOLIO_URL,
      mainEntityOfPage: `${SITE_URL}/about-developer`,
      image: LOGO_URL,
      email: `mailto:${CREATOR_EMAIL}`,
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: 'Bansal Institute of Research & Technology, Bhopal',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bhopal',
        addressRegion: 'Madhya Pradesh',
        addressCountry: 'IN',
      },
      sameAs: [PORTFOLIO_URL, GITHUB_PROFILE, LINKEDIN_URL, INSTAGRAM_URL, GITHUB_REPO],
      knowsAbout: [
        'Full Stack Web Development',
        'React',
        'TypeScript',
        'JavaScript',
        'Vite',
        'Firebase',
        'C++',
        'Responsive Web Design',
        'Developer Tools',
        'Localhost Mobile Preview',
        'PremDevView',
        'Prem Dev View',
      ],
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: [BRAND_SPACED, 'prem dev view', 'premdev view', 'premdevview'],
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: LOGO_URL,
        width: 1254,
        height: 1254,
      },
      founder: { '@id': `${SITE_URL}/#person` },
      sameAs: [GITHUB_REPO, GITHUB_PROFILE],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: `${BRAND_SPACED} (${SITE_NAME})`,
      alternateName: [SITE_NAME, BRAND_SPACED, 'prem dev view', 'premdev view', 'premdevview'],
      inLanguage: 'en',
      description:
        'Official web application for Prem Dev View (PremDevView), a free localhost mobile preview tool created by Prem Sagar Pandey.',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': ['WebApplication', 'SoftwareApplication'],
      '@id': `${SITE_URL}/#webapp`,
      name: `${BRAND_SPACED} (${SITE_NAME})`,
      alternateName: [SITE_NAME, BRAND_SPACED, 'prem dev view', 'premdev view', 'premdevview'],
      url: `${SITE_URL}/`,
      applicationCategory: 'DeveloperApplication',
      applicationSubCategory: 'Mobile Responsive Testing & Localhost Simulator',
      operatingSystem: 'All (Web Browser)',
      browserRequirements: 'Requires HTML5 and JavaScript',
      softwareVersion: '1.0.0',
      isAccessibleForFree: true,
      license: 'https://opensource.org/licenses/MIT',
      codeRepository: GITHUB_REPO,
      image: LOGO_URL,
      screenshot: LOGO_URL,
      sameAs: [GITHUB_REPO, `${PORTFOLIO_URL}#project-prem-dev-view`],
      description:
        'Prem Dev View (PremDevView) by Prem Sagar Pandey allows developers to preview and test localhost servers (3000, 5173, 5500, 8080, 8000) and un-deployed web applications in an authentic virtual smartphone frame.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      author: { '@id': `${SITE_URL}/#person` },
      creator: { '@id': `${SITE_URL}/#person` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      featureList: [
        'Direct localhost streaming for ports 3000, 5173, 5500, 8080, and 8000',
        'Smart URL and port normalization (localhost, 127.0.0.1, 0.0.0.0, private LAN IPs)',
        'Portrait and Landscape orientation toggle (keyboard shortcut R)',
        'Preview history navigation (Back, Forward, Reload, Home)',
        'Light and Dark developer workspace themes',
        '100% client-side privacy with zero tracking or external proxies',
      ],
    },
  ];
}

export function buildStructuredData(page: Page): Record<string, unknown> {
  const meta = ROUTE_META[page];
  const graph: Record<string, unknown>[] = [...buildBaseNodes()];

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Prem Dev View',
      item: `${SITE_URL}/`,
    },
  ];

  if (page !== 'home') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: meta.breadcrumbName,
      item: meta.canonical,
    });
  }

  graph.push({
    '@type': 'BreadcrumbList',
    '@id': `${meta.canonical}#breadcrumb`,
    itemListElement: breadcrumbItems,
  });

  graph.push({
    '@type': page === 'about' ? 'AboutPage' : page === 'about-developer' ? 'ProfilePage' : 'WebPage',
    '@id': `${meta.canonical}#webpage`,
    url: meta.canonical,
    name: meta.title,
    description: meta.description,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: page === 'about-developer' ? { '@id': `${SITE_URL}/#person` } : { '@id': `${SITE_URL}/#webapp` },
    ...(page === 'about-developer' ? { mainEntity: { '@id': `${SITE_URL}/#person` } } : {}),
    breadcrumb: { '@id': `${meta.canonical}#breadcrumb` },
  });

  if (page === 'home') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: HOME_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  if (page === 'how-to') {
    graph.push({
      '@type': 'HowTo',
      '@id': `${SITE_URL}/how-to#howto`,
      name: 'How to preview a localhost website on mobile with Prem Dev View (PremDevView)',
      description:
        'Step-by-step guide to testing localhost and un-deployed web applications inside a virtual smartphone frame using Prem Dev View.',
      totalTime: 'PT1M',
      tool: [{ '@type': 'HowToTool', name: 'Prem Dev View (PremDevView)' }],
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Run your local server',
          text: 'Start your development server in your terminal or editor (e.g. npm run dev, npm start, or VS Code Open with Live Server).',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Copy your local address or port',
          text: 'Copy your localhost URL such as http://localhost:5173, http://localhost:3000, http://127.0.0.1:5500/index.html, or a port shortcut like 3000.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Paste URL and click Preview',
          text: 'Open Prem Dev View at https://prem-dev-view.vercel.app/, paste your URL or port into the input field, and click Preview or press Enter.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Test responsiveness and interactions',
          text: 'Toggle Portrait and Landscape mode (press R), navigate history with Back/Forward/Reload controls, and test touch targets and mobile layouts.',
        },
      ],
    });
  }

  if (page === 'about-developer') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/about-developer#faq`,
      mainEntity: DEVELOPER_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
