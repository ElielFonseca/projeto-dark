'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  Shield,
  ArrowLeft,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import LandingBackground from '@/components/LandingBackground';
import { clearTokens, getToken, getUser } from '@/lib/api';
import Avatar from '@/components/Avatar';
import ThemeToggle from '@/components/ThemeToggle';
import { useToast } from '@/components/ToastProvider';
import type { User } from '@/types';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  const [user, setUserState] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      router.replace('/');
      return;
    }

    const stored = getUser<User>();
    if (stored?.role !== 'ADMIN') {
      router.replace('/dashboard');
      return;
    }

    setUserState(stored);
    setReady(true);
  }, [router]);

  function handleLogout() {
    clearTokens();
    toast('Sessão encerrada', 'info');
    router.push('/');
  }

  if (!ready) {
    return (
      <div className="relative min-h-screen">
        <LandingBackground variant="app" />
        <div className="relative z-10 min-h-screen flex items-center justify-center">
          <div className="animate-pulse text-primary font-mono">INITIALIZING...</div>
        </div>
      </div>
    );
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/users', label: 'Usuários', icon: Users },
  ];

  return (
    <div className="relative min-h-screen flex">
      <LandingBackground variant="app" />

      <aside className="relative z-20 w-64 glass-panel border-r flex flex-col shrink-0 min-h-screen">
        <div className="p-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-warning/10 border border-warning/30 shrink-0">
              <Shield className="w-6 h-6 text-warning" />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-sm font-mono leading-tight">
                DARK<span className="text-warning">OPS</span>
              </p>
              <p className="text-xs text-warning font-mono mt-1">// admin_panel</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? 'nav-link-active' : 'nav-link-inactive'}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}

          <a
            href="http://localhost:3001/api/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link-inactive"
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            API Docs
          </a>
        </nav>

        <div className="p-4 border-t border-border space-y-4">
          {user && (
            <div className="flex items-center gap-3">
              <Avatar name={user.name} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium truncate leading-tight">{user.name}</p>
                <p className="text-xs text-muted truncate mt-1">{user.email}</p>
              </div>
            </div>
          )}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/dashboard"
              className="flex-1 nav-link-inactive text-xs py-2"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              Portal
            </Link>
            <button
              onClick={handleLogout}
              className="p-2 text-muted hover:text-danger transition-colors rounded-lg hover:bg-surface-hover/50"
              title="Sair"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      <main className="relative z-10 flex-1 overflow-auto min-h-screen">
        <div className="p-6 sm:p-8 lg:p-10 max-w-6xl animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
}
