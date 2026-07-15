'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Users, UserCheck, UserX, Crosshair, UserPlus, ShieldCheck } from 'lucide-react';
import StatCard from '@/components/StatCard';
import DashboardCharts from '@/components/DashboardCharts';
import Avatar from '@/components/Avatar';
import { api, getToken } from '@/lib/api';
import type { DashboardStats } from '@/types';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    if (!getToken()) {
      router.replace('/login');
      return;
    }

    api<DashboardStats>('/admin/dashboard')
      .then(setStats)
      .catch(() => router.replace('/login'));
  }, [router]);

  if (!stats) {
    return (
      <div className="animate-pulse text-primary font-mono">Carregando dashboard...</div>
    );
  }

  return (
    <div>
      <header className="mb-8 sm:mb-10">
        <p className="text-xs font-mono text-muted uppercase tracking-widest mb-2">
          // painel_administrativo
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold font-mono leading-tight">Dashboard</h1>
        <p className="text-muted mt-2 text-sm leading-relaxed">
          Visão geral do Dark Ops Portal
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
        <StatCard label="Total de Usuários" value={stats.totalUsers} icon={<Users className="w-5 h-5" />} />
        <StatCard label="Usuários Ativos" value={stats.activeUsers} icon={<UserCheck className="w-5 h-5" />} color="text-success" />
        <StatCard label="Usuários Inativos" value={stats.inactiveUsers} icon={<UserX className="w-5 h-5" />} color="text-danger" />
        <StatCard label="Operações" value={stats.totalOperations} icon={<Crosshair className="w-5 h-5" />} color="text-accent" />
        <StatCard label="Cadastros Públicos" value={stats.publicRegistrations} icon={<UserPlus className="w-5 h-5" />} />
        <StatCard label="Criados pelo Admin" value={stats.adminCreated} icon={<ShieldCheck className="w-5 h-5" />} color="text-warning" />
      </div>

      <DashboardCharts charts={stats.charts} />

      {stats.recentUsers.length > 0 && (
        <div className="card-static mt-8 sm:mt-10 animate-fade-in">
          <h3 className="text-sm font-semibold text-muted mb-5 uppercase tracking-wider">
            Últimos cadastros
          </h3>
          <div className="space-y-4">
            {stats.recentUsers.map((u) => (
              <div
                key={u.id}
                className="flex items-center gap-3 py-3 border-b border-border/50 last:border-0"
              >
                <Avatar name={u.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{u.name}</p>
                  <p className="text-xs text-muted truncate">{u.email}</p>
                </div>
                <span className={u.role === 'ADMIN' ? 'badge-admin' : 'badge-user'}>
                  {u.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
