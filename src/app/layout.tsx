import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '3D Project Orchestration Dashboard',
  description: 'A high-performance interactive anti-gravity particle dashboard monitoring real-time telemetry metrics using Next.js 14, React Three Fiber, and WebSockets.',
  keywords: 'React Three Fiber, Three.js, Next.js, WebSockets, Zustand, Data Visualization, WebGL',
  authors: [{ name: 'Senior Developer Portfolio' }]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Load Inter font from Google Fonts CDN for crisp readability */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;600;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased select-none font-sans">
        {children}
      </body>
    </html>
  );
}
