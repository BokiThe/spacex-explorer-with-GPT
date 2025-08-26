import './globals.css';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { RQProvider } from '@/lib/queryClient';
import { Heart, Rocket } from 'lucide-react';

export const metadata = {
  title: 'SpaceX Explorer',
  description: 'SpaceX Explorer using public SpaceX API v4'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <RQProvider>
          <header className="border-b border-zinc-800">
            <nav className="container py-4 flex items-center gap-4 justify-between">
              <Link href="/" className="flex items-center gap-2 text-xl font-bold">
                <Rocket className="w-5 h-5" /> SpaceX Explorer
              </Link>
              <div className="flex items-center gap-2">
                <Link className="btn" href="/favorites"><Heart className="w-4 h-4" /> Favorites</Link>
              </div>
            </nav>
          </header>
          <main className="container py-6">{children}</main>
          <footer className="container py-10 text-sm text-zinc-400">
            Built with Next.js, React Query, Zustand, react-window, Tailwind.
          </footer>
        </RQProvider>
      </body>
    </html>
  );
}
