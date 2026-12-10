import type { Metadata } from 'next';
import { PROFILE } from '@/data/portfolio';
// @ts-expect-error Next.js handles global CSS imports at runtime.
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.website),
  title: `${PROFILE.fullName} | ${PROFILE.role}`,
  description: `${PROFILE.role} based in Hyderabad, India. ${PROFILE.tagline}`,
  keywords: [
    'Sai Abbhiram Valupadasu',
    'Sai Abbhiram',
    'saiabbhiram',
    'DevOps Engineer',
    'Cloud Engineer',
    'Hyderabad',
    'AWS',
    'EC2',
    'S3',
    'IAM',
    'VPC',
    'Lambda',
    'RDS',
    'Docker',
    'Kubernetes',
    'Helm',
    'Jenkins',
    'Terraform',
    'Ansible',
    'Linux',
    'Prometheus',
    'Grafana',
    'Nginx',
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.website }],
  alternates: {
    canonical: PROFILE.website,
  },
  openGraph: {
    type: 'website',
    title: `${PROFILE.fullName} | ${PROFILE.role}`,
    description: PROFILE.tagline,
    url: PROFILE.website,
    siteName: PROFILE.fullName,
    locale: 'en_US',
    images: [
      {
        url: PROFILE.photo,
        alt: `${PROFILE.fullName} — ${PROFILE.role}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PROFILE.fullName} | ${PROFILE.role}`,
    description: PROFILE.tagline,
    images: [PROFILE.photo],
  },
  icons: {
    icon: [
      { url: '/portfolio/fav/favicon.svg?v=2', type: 'image/svg+xml' },
      { url: '/portfolio/fav/favicon.ico?v=2', sizes: 'any' },
      { url: '/portfolio/fav/favicon-32x32.png?v=2', sizes: '32x32', type: 'image/png' },
      { url: '/portfolio/fav/favicon-16x16.png?v=2', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/portfolio/fav/apple-touch-icon.png?v=2',
  },
  manifest: '/portfolio/fav/site.webmanifest?v=2',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${PROFILE.website}/#website`,
      url: `${PROFILE.website}/`,
      name: PROFILE.fullName,
      publisher: { '@id': `${PROFILE.website}/#person` },
      inLanguage: 'en',
    },
    {
      '@type': 'ProfilePage',
      '@id': `${PROFILE.website}/#profilepage`,
      url: `${PROFILE.website}/`,
      name: `${PROFILE.fullName} | ${PROFILE.role}`,
      isPartOf: { '@id': `${PROFILE.website}/#website` },
      mainEntity: { '@id': `${PROFILE.website}/#person` },
      inLanguage: 'en',
    },
    {
      '@type': 'Person',
      '@id': `${PROFILE.website}/#person`,
      name: PROFILE.fullName,
      jobTitle: PROFILE.role,
      url: PROFILE.website,
      email: `mailto:${PROFILE.email}`,
      image: `${PROFILE.website}${PROFILE.photo}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        addressCountry: 'IN',
      },
      alumniOf: 'Vignana Bharathi Institute of Technology',
      knowsAbout: [
        'AWS',
        'Docker',
        'Kubernetes',
        'Helm',
        'Jenkins',
        'Terraform',
        'Ansible',
        'Linux',
        'Prometheus',
        'Grafana',
        'Nginx',
        'CI/CD',
        'Python',
        'MySQL',
      ],
      sameAs: [PROFILE.linkedin, PROFILE.github],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#08090b" />
        <link rel="me" href={PROFILE.linkedin} />
        <link rel="me" href={PROFILE.github} />
        <link
          rel="preload"
          href="/portfolio/fonts/space-grotesk-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/portfolio/fonts/jetbrains-mono-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=null;try{t=localStorage.getItem('theme');}catch(e){}if(t!=='light'&&t!=='dark')t='dark';document.documentElement.setAttribute('data-theme',t);})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <div className="backdrop" aria-hidden="true">
          <div className="backdrop__grid" />
          <div className="backdrop__glow" />
          <div className="backdrop__grain" />
        </div>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
