import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Krupal Upadhyay — Multimodal AI, Vision & LLM Systems',
  description:
    'Portfolio of Krupal Upadhyay — ML Engineer at IIT Jodhpur building Multimodal AI & Vision, Retrieval & Ranking, and Agentic LLM Systems.',
  metadataBase: new URL('https://krupal-upadhyay.vercel.app'),
  openGraph: {
    title: 'Krupal Upadhyay — Multimodal AI, Vision & LLM Systems',
    description:
      'Building event-driven video reasoning, multi-tenant MCP/LangGraph agents, and hybrid retrieval systems.',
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
