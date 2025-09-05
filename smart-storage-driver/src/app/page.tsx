'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDriver } from '@/contexts/DriverContext';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useDriver();

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        router.replace('/dashboard');
      } else {
        router.replace('/login');
      }
    }
  }, [isAuthenticated, isLoading, router]);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-white text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
        <p>Loading Smart Storage Driver App...</p>
      </div>
    </div>
  );
}
