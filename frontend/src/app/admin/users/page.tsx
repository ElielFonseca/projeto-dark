'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Plus, Trash2, Pencil, Search, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { api, getToken } from '@/lib/api';
import Avatar from '@/components/Avatar';
import { getLevelInfo } from '@/lib/xp';
import { useToast } from '@/components/ToastProvider';
import type { User, PaginatedUsers } from '@/types';

export default function AdminUsersPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 10, totalPages: 1 });
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [page, setPage] = useState(1);

  const loadUsers = useCallback(async () => {
    const params = new URLSearchParams({
      page: String(page),
      limit: '10',
    });
    if (search) params.set('search', search);
    if (roleFilter) params.set('role', roleFilter);
    if (statusFilter) params.set('status', statusFilter);

    const data = await api<PaginatedUsers>(`/admin/users?${params}`);
    setUsers(data.items);
    setMeta(data.meta);
  }, [page, search, roleFilter, statusFilter]);

  useEffect(() => {
    if (!getToken()) {
      router.replace('/login');
      return;
    }
    loadUsers();
  }, [router, loadUsers]);

  async function handleToggleStatus(user: User) {
    const newStatus = user.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    await api(`/admin/users/${user.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: newStatus }),
    });
    toast(`Status de ${user.name} atualizado`, 'success');
    loadUsers();
  }

  async function handleToggleRole(user: User) {
    const newRole = user.role === 'ADMIN' ? 'USER' : 'ADMIN';
    await api(`/admin/users/${user.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ role: newRole }),
    });
    toast(`Role de ${user.name} alterada para ${newRole}`, 'success');
    loadUsers();
  }

  async function handleSaveName(id: string) {
    await api(`/admin/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ name: editName }),
    });
    setEditingId(null);
    toast('Nome atualizado', 'success');
    loadUsers();
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Remover ${name}?`)) return;
    await api(`/admin/users/${id}`, { method: 'DELETE' });
    toast('Usuário removido', 'success');
    loadUsers();
  }

  return (
    <div>
      <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-mono text-muted uppercase tracking-widest mb-2">
            // gerenciar_operadores
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold font-mono leading-tight">Usuários</h1>
          <p className="text-muted mt-2 text-sm">{meta.total} operadores cadastrados</p>
        </div>
        <Link href="/admin/users/new" className="btn-primary flex items-center justify-center gap-2 shrink-0">
          <Plus className="w-4 h-4" />
          Novo Usuário
        </Link>
      </header>

      <div className="card-static mb-6 p-5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="input-field pl-9"
              placeholder="Buscar por nome ou email..."
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
            className="input-field w-full sm:w-36"
          >
            <option value="">Todas roles</option>
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="input-field w-full sm:w-36"
          >
            <option value="">Todos status</option>
            <option value="ACTIVE">Ativo</option>
            <option value="INACTIVE">Inativo</option>
          </select>
        </div>
      </div>

      <div className="card-static overflow-x-auto p-4 sm:p-6">
        <table className="w-full text-sm min-w-[800px]">
          <thead>
            <tr className="border-b border-border text-muted text-left text-xs">
              <th className="pb-4 pr-4 font-medium">Operador</th>
              <th className="pb-4 pr-4 font-medium">Email</th>
              <th className="pb-4 pr-4 font-medium">Nível</th>
              <th className="pb-4 pr-4 font-medium">XP</th>
              <th className="pb-4 pr-4 font-medium">Role</th>
              <th className="pb-4 pr-4 font-medium">Status</th>
              <th className="pb-4 pr-4 font-medium">Origem</th>
              <th className="pb-4 font-medium">Ações</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-10 text-center text-muted">
                  Nenhum usuário encontrado
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="border-b border-border/40">
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3 min-w-[160px]">
                      <Avatar name={user.name} size="sm" />
                      {editingId === user.id ? (
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                          <input
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="input-field py-1.5 text-sm min-w-[120px]"
                          />
                          <button onClick={() => handleSaveName(user.id)} className="text-primary text-xs whitespace-nowrap">
                            Salvar
                          </button>
                        </div>
                      ) : (
                        <span className="font-medium leading-snug">{user.name}</span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 pr-4 text-muted max-w-[180px]">
                    <span className="block truncate">{user.email}</span>
                  </td>
                  <td className="py-4 pr-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-primary font-bold px-2 py-0.5 rounded-full border border-primary/30 bg-primary/10">
                      <Star className="w-3 h-3 fill-primary shrink-0" />
                      Nv.{getLevelInfo(user.xp ?? 0).level}
                    </span>
                  </td>
                  <td className="py-4 pr-4 whitespace-nowrap">
                    <span className="text-xs font-mono text-warning font-bold">
                      {user.xp ?? 0} XP
                    </span>
                  </td>
                  <td className="py-4 pr-4">
                    <button onClick={() => handleToggleRole(user)} className={user.role === 'ADMIN' ? 'badge-admin' : 'badge-user'}>
                      {user.role}
                    </button>
                  </td>
                  <td className="py-4 pr-4">
                    <button onClick={() => handleToggleStatus(user)} className={user.status === 'ACTIVE' ? 'badge-active' : 'badge-inactive'}>
                      {user.status === 'ACTIVE' ? 'Ativo' : 'Inativo'}
                    </button>
                  </td>
                  <td className="py-4 pr-4 text-muted text-xs max-w-[120px]">
                    <span className="leading-relaxed block">
                      {user.createdBy ? `Admin: ${user.creator?.name || '—'}` : 'Cadastro público'}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex gap-1">
                      <button
                        onClick={() => { setEditingId(user.id); setEditName(user.name); }}
                        className="p-2 text-muted hover:text-primary transition-colors rounded-lg hover:bg-surface-hover/60"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id, user.name)}
                        className="p-2 text-muted hover:text-danger transition-colors rounded-lg hover:bg-surface-hover/60"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {meta.totalPages > 1 && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-6 pt-5 border-t border-border">
            <p className="text-sm text-muted">
              Página {meta.page} de {meta.totalPages}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="btn-secondary p-2 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                disabled={page >= meta.totalPages}
                className="btn-secondary p-2 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
