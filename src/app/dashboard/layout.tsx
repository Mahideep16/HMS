'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { getDemoUser } from '@/lib/auth';
import type { User } from '@/lib/types';
import { Spinner } from '@/components/ui/Spinner';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Check demo authentication
    const currentUser = getDemoUser();
    if (!currentUser) {
      router.replace('/login');
    } else {
      setUser(currentUser);
      setIsCheckingAuth(false);
    }
  }, [router]);

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-brand-bg">
        <Spinner size="lg" className="border-t-brand-primary" />
        <p className="mt-4 text-xs font-medium text-brand-text-secondary animate-pulse">
          Verifying hospital portal session...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg">
      {/* Navigation Sidebar */}
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
        currentUser={user}
      />

      {/* Main Content Area (offset by sidebar width on desktop) */}
      <div className="flex flex-col lg:pl-64">
        {/* Top Header */}
        <Header
          onMobileMenuToggle={() => setMobileMenuOpen(true)}
          currentUser={user}
        />

        {/* Dashboard Main View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
