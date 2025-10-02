import './globals.css';
import { ReactNode } from 'react';
import ClientProviders from './client-providers';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>YourMovieApp</title>
      </head>
      <body>
        <ClientProviders>
          <nav style={{
            display: 'flex',
            gap: 32,
            padding: '24px 32px',
            background: '#111',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '1.4rem',
            letterSpacing: '0.5px'
          }}>
            <a href="/" style={{color:'#fff', textDecoration:'none', fontWeight:600}}>Search</a>
            <a href="/favorites" style={{color:'#fff', textDecoration:'none', fontWeight:600}}>Favorites</a>
          </nav>
          <main style={{padding:16}}>{children}</main>

        </ClientProviders>
      </body>
    </html>
  );
}
