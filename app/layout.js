import './globals.css';
import { studio } from '@/data/studio';
import Effects from '@/components/Effects';
import { settingsScript } from '@/lib/settings';
import { SETTINGS_KEY } from '@/lib/site';

export const metadata = {
  title: 'Neural Nexus Studios',
  description: `${studio.tagline}. ${studio.about}`,
  metadataBase: new URL('https://avishakeadhikary.github.io/Neural-Nexus-Studios'),
  icons: {
    icon: '/Neural-Nexus-Studios/favicon.svg'
  },
  // Social card: public/og.png, rendered from .github/og.svg by design-language/scripts/og.mjs.
  openGraph: {
    type: 'website',
    siteName: 'Neural Nexus Studios',
    title: 'Neural Nexus Studios',
    description: `${studio.tagline}. ${studio.about}`,
    images: [{ url: 'og.png', width: 1200, height: 630, alt: 'Neural Nexus Studios' }],
  },
  twitter: { card: 'summary_large_image', title: 'Neural Nexus Studios', description: `${studio.tagline}. ${studio.about}`, images: ['og.png'] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Applies motion/cursor settings before first paint (design-language settings.js). */}
        <script dangerouslySetInnerHTML={{ __html: settingsScript(SETTINGS_KEY) }} />
      </head>
      <body>
        {children}
        <Effects />
      </body>
    </html>
  );
}
