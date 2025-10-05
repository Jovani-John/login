'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/api/auth';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = authService.getToken();
    
    if (token) {
      // لو فيه token، روح dashboard
      router.push('/dashboard');
    } else {
      // لو مافيش token، روح login
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-white to-secondary/5">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>
  );
}