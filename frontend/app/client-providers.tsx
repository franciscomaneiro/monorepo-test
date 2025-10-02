"use client";
import { ReactNode, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NotificationsProvider } from '../components/Notifications';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

export default function ClientProviders({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <NotificationsProvider>
        {children}
        <ReactQueryDevtools initialIsOpen={false} />
      </NotificationsProvider>
    </QueryClientProvider>
  );
}
