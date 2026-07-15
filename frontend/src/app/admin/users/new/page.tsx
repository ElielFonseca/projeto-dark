'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { api } from '@/lib/api';
import { useToast } from '@/components/ToastProvider';
import type { User } from '@/types';

export default function NewUserPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'USER' | 'ADMIN'>('USER');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await api<User>('/admin/users', {
        method: 'POST',
        body: JSON.stringify({ name, email, password, role }),
      });
      toast('Usuário criado com sucesso!', 'success');
      router.push('/admin/users');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Erro ao criar usuário', 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg animate-fade-in">
      <Link
        href="/admin/users"
        className="flex items-center gap-2 text-sm text-muted hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar
      </Link>

      <h1 className="text-2xl font-bold mb-1 font-mono">Novo Usuário</h1>
      <p className="text-muted mb-8 text-sm">Criar conta de operador pelo painel admin</p>

      <form onSubmit={handleSubmit} className="card-static space-y-4">
        <div>
          <label className="block text-xs text-muted mb-1.5 font-mono uppercase">Nome</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" required minLength={2} />
        </div>
        <div>
          <label className="block text-xs text-muted mb-1.5 font-mono uppercase">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" required />
        </div>
        <div>
          <label className="block text-xs text-muted mb-1.5 font-mono uppercase">Senha</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" required minLength={6} />
        </div>
        <div>
          <label className="block text-xs text-muted mb-1.5 font-mono uppercase">Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value as 'USER' | 'ADMIN')} className="input-field">
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 font-mono">
          <UserPlus className="w-4 h-4" />
          {loading ? 'CRIANDO...' : 'CRIAR USUÁRIO'}
        </button>
      </form>
    </div>
  );
}
