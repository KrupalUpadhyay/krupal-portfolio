import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Krupal Upadhyay — AI Engineering, AI Agents & Computer Vision',
  description:
    'Portfolio of Krupal Upadhyay — AI Engineering, agentic LLM systems, computer vision, and autonomous perception research at IIT Jodhpur.',
  metadataBase: new URL('https://krupal-upadhyay.vercel.app'),
  openGraph: {
    title: 'Krupal Upadhyay — AI Engineering, Agents & Computer Vision',
    description:
      'Building AI agents, LLM orchestration systems, and computer vision pipelines.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#090c12',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
