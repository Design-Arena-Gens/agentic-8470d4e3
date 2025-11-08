import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BLOOD RUN 02:00',
  description: 'Agent Slade ? a visceral microfiction vignette rendered as a cinematic experience.',
  applicationName: 'BLOOD RUN',
  openGraph: {
    title: 'BLOOD RUN 02:00',
    description: 'Agent Slade ? a visceral microfiction vignette rendered as a cinematic experience.',
    url: 'https://agentic-8470d4e3.vercel.app',
    siteName: 'BLOOD RUN',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BLOOD RUN 02:00',
    description: 'Agent Slade ? a visceral microfiction vignette rendered as a cinematic experience.'
  }
};

export const viewport: Viewport = {
  themeColor: '#0b0c10'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full bg-black">
      <body className="min-h-screen text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
