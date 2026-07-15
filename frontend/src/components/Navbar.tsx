'use client';

import { useRouter } from 'next/navigation';
import { Shield, LogOut, Star } from 'lucide-react';
import { clearTokens, getUser } from '@/lib/api';
import { getLevelInfo } from '@/lib/xp';
import Avatar from '@/components/Avatar';
import ThemeToggle from '@/components/ThemeToggle';
import { useToast } from '@/components/ToastProvider';
import type { User } from '@/types';

interface NavbarProps {
  showAdminLink?: boolean;
}

export default function Navbar({ showAdminLink }: NavbarProps) {
  const router = useRouter();
  const { toast } = useToast();
  const user = getUser<User>();
  const level = user?.xp != null ? getLevelInfo(user.xp).level : 1;

  function handleLogout() {
    clearTokens();
    toast('Sessão encerrada', 'info');
    router.push('/');
  }

  return (
    <nav className="glass-panel border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 min-h-[4rem] py-2">
          <div className="flex items-center gap-3 shrink-0">
            <Shield className="w-7 h-7 text-primary" />
            <span className="text-lg font-bold tracking-tight font-mono">
              DARK<span className="text-primary">OPS</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-end">
            {user && user.role === 'USER' && (
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-warning/30 bg-warning/10">
                <Star className="w-3.5 h-3.5 text-warning fill-warning shrink-0" />
                <span className="text-xs font-mono text-warning whitespace-nowrap">
                  Nv.{level}
                </span>
              </div>
            )}

            {user && (
              <div className="flex items-center gap-2 min-w-0 max-w-[140px] sm:max-w-[200px]">
                <Avatar name={user.name} size="sm" />
                <span className="text-sm text-muted truncate hidden sm:block">
                  {user.name}
                </span>
              </div>
            )}

            {showAdminLink && user?.role === 'ADMIN' && (
              <button
                onClick={() => router.push('/admin')}
                className="text-xs font-mono text-warning border border-warning/30 px-2.5 py-1.5 rounded-lg hover:bg-warning/10 transition-colors whitespace-nowrap"
              >
                ADMIN
              </button>
            )}

            <ThemeToggle />

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-sm text-muted hover:text-danger transition-colors px-2 py-1.5 rounded-lg hover:bg-surface-hover/50"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
