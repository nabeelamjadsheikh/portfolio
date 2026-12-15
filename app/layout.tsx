import './globals.css';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { SmoothScroll } from '@/components/providers/smooth-scroll';
import { profile } from '@/lib/content';

// Self-hosted variable fonts (latin). Loaded locally so the production build
// never has to reach Google Fonts — avoids the Vercel build-time fetch timeout.
const archivo = localFont({
  src: './fonts/archivo.woff2',
  variable: '--f-archivo',
  display: 'swap',
  weight: '100 900',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});

const jb = localFont({
  src: './fonts/jetbrainsmono.woff2',
  variable: '--f-jb',
  display: 'swap',
  weight: '100 800',
});

const instrument = localFont({
  src: './fonts/instrumentsans.woff2',
  variable: '--f-instrument',
  display: 'swap',
  weight: '400 700',
});

const url = profile.portfolio;
const description =
  'Nabeel Ahmad — Full Stack Software Engineer with 7 years building web platforms end to end on NestJS, Node.js, Next.js and React — led engineering on Keyhole (acquired by Muck Rack) and now leads a multi-tenant cybersecurity platform with a RAG layer.';

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: 'Nabeel Ahmad — Full-Stack Engineer',
  description,
  keywords: [
    'Nabeel Ahmad',
    'Full-Stack Engineer',
    'Next.js',
    'NestJS',
    'AI Engineer',
    'RAG',
    'LLM',
    'Microservices',
    'TypeScript',
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: 'Nabeel Ahmad — Full-Stack Engineer',
    description,
    type: 'website',
    url,
    siteName: profile.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nabeel Ahmad — Full-Stack Engineer',
    description,
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  url,
  address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ['Next.js', 'NestJS', 'AI', 'RAG', 'LLM', 'Microservices', 'Cloud'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${jb.variable} ${instrument.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
