'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, Crosshair, Sparkles, BookOpen } from 'lucide-react';
import PortalShell from '@/components/PortalShell';
import Navbar from '@/components/Navbar';
import Card from '@/components/Card';
import Avatar from '@/components/Avatar';
import XpBar from '@/components/XpBar';
import { useToast } from '@/components/ToastProvider';
import { api, getToken, getUser, setUser } from '@/lib/api';
import type { User, Operation, OperationStatus, OperationUpdateResult } from '@/types';

const statusLabels: Record<OperationStatus, string> = {
  PENDING: 'Pendente',
  IN_PROGRESS: 'Em Progresso',
  COMPLETED: 'Concluída',
};

const statusColors: Record<OperationStatus, string> = {
  PENDING: 'text-warning',
  IN_PROGRESS: 'text-primary',
  COMPLETED: 'text-success',
};

export default function DashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUserState] = useState<User | null>(null);
  const [operations, setOperations] = useState<Operation[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!getToken()) {
      router.replace('/');
      return;
    }

    const stored = getUser<User>();
    if (stored?.role === 'ADMIN') {
      router.replace('/admin');
      return;
    }

    setUserState(stored);
    loadOperations();
    refreshProfile();
  }, [router]);

  async function refreshProfile() {
    try {
      const profile = await api<User>('/auth/me');
      setUserState(profile);
      setUser(profile);
    } catch {
      /* keep stored user */
    }
  }

  async function loadOperations() {
    try {
      const data = await api<Operation[]>('/operations');
      setOperations(data);
    } catch {
      router.replace('/');
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    const op = await api<Operation>('/operations', {
      method: 'POST',
      body: JSON.stringify({ title, description }),
    });

    setOperations([op, ...operations]);
    setTitle('');
    setDescription('');
    toast('Operação criada!', 'success');
  }

  async function handleStatusChange(id: string, status: OperationStatus) {
    const current = operations.find((o) => o.id === id);
    if (current?.status === status) return;

    const oldLevel = Math.floor((user?.xp ?? 0) / 100) + 1;

    const result = await api<OperationUpdateResult>(`/operations/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });

    setOperations(operations.map((o) => (o.id === id ? result.operation : o)));

    if (result.xpGained > 0) {
      const updatedUser = { ...user!, xp: result.levelInfo.xp };
      setUserState(updatedUser);
      setUser(updatedUser);
      toast(`+${result.xpGained} XP! Operação "${statusLabels[status]}"`, 'success');
      if (result.levelInfo.level > oldLevel) {
        setTimeout(() => {
          toast(`Level Up! Agora você é Nível ${result.levelInfo.level}!`, 'success');
        }, 600);
      }
    } else {
      toast('Status atualizado', 'info');
    }
  }

  async function handleDelete(id: string) {
    await api(`/operations/${id}`, { method: 'DELETE' });
    setOperations(operations.filter((o) => o.id !== id));
    toast('Operação removida', 'info');
  }

  if (loading) {
    return (
      <PortalShell>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-pulse text-primary font-mono">Carregando...</div>
        </div>
      </PortalShell>
    );
  }

  const userXp = user?.xp ?? 0;

  return (
    <PortalShell>
      <Navbar showAdminLink />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Header */}
        <section className="flex flex-col sm:flex-row sm:items-center gap-5">
          {user && <Avatar name={user.name} size="lg" />}
          <div className="min-w-0">
            <p className="text-xs font-mono text-muted uppercase tracking-widest mb-2">
              // portal_do_operador
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold font-mono leading-tight">
              Olá, <span className="text-primary">{user?.name}</span>
            </h1>
            <p className="text-muted mt-2 text-sm leading-relaxed">
              Gerencie suas operações e ganhe XP a cada progresso
            </p>
          </div>
        </section>

        {/* XP */}
        <section>
          <XpBar xp={userXp} />
        </section>

        {/* Nova operação */}
        <section>
          <Card>
            <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
              <Plus className="w-5 h-5 text-primary shrink-0" />
              Nova Operação
            </h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input-field"
                placeholder="Título da operação"
                required
              />
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input-field"
                placeholder="Descrição (opcional)"
              />
              <button type="submit" className="btn-primary w-full sm:w-auto">
                Criar Operação
              </button>
            </form>
          </Card>
        </section>

        {/* Lista */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Crosshair className="w-5 h-5 text-accent shrink-0" />
            Suas Operações
            <span className="text-sm font-mono text-muted">({operations.length})</span>
          </h2>

          {operations.length === 0 ? (
            <Card>
              <div className="text-center py-8 px-4">
                <BookOpen className="w-10 h-10 text-muted mx-auto mb-3 opacity-50" />
                <p className="text-muted leading-relaxed">
                  Nenhuma operação ainda. Crie sua primeira e comece a ganhar XP!
                </p>
              </div>
            </Card>
          ) : (
            <div className="space-y-3">
              {operations.map((op) => (
                <Card key={op.id} className="p-4 sm:p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start gap-2">
                        <h3 className="font-medium leading-snug break-words">{op.title}</h3>
                        {op.status === 'COMPLETED' && (
                          <Sparkles className="w-4 h-4 text-success shrink-0 mt-0.5" />
                        )}
                      </div>
                      {op.description && (
                        <p className="text-sm text-muted leading-relaxed break-words">
                          {op.description}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 sm:shrink-0">
                      <select
                        value={op.status}
                        onChange={(e) =>
                          handleStatusChange(op.id, e.target.value as OperationStatus)
                        }
                        className={`input-field py-2 px-3 text-sm w-full sm:w-auto min-w-[140px] ${statusColors[op.status]}`}
                      >
                        {Object.entries(statusLabels).map(([key, label]) => (
                          <option key={key} value={key}>
                            {label}
                          </option>
                        ))}
                      </select>

                      <button
                        onClick={() => handleDelete(op.id)}
                        className="btn-danger p-2.5 shrink-0"
                        title="Remover"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>
    </PortalShell>
  );
}
