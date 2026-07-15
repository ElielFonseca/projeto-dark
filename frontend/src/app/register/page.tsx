'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, Eye, EyeOff, UserPlus } from 'lucide-react';
import { api, setTokens, setUser } from '@/lib/api';
import { useToast } from '@/components/ToastProvider';
import ThemeToggle from '@/components/ThemeToggle';
import type { AuthResponse } from '@/types';

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await api<AuthResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      });

      setTokens(data.accessToken, data.refreshToken);
      setUser(data.user);
      toast('Conta criada com sucesso!', 'success');
      router.push('/dashboard');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Erro ao cadastrar', 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-accent/15 via-background to-background" />

      <div className="absolute top-4 right-4 z-20">
        <ThemeToggle />
      </div>

      <div className="card w-full max-w-md relative z-10 animate-fade-in backdrop-blur-sm">
        <div className="text-center mb-8">
          <Shield className="w-12 h-12 text-accent mx-auto mb-4" />
          <h1 className="text-2xl font-bold font-mono">NOVO OPERADOR</h1>
          <p className="text-muted mt-2 text-sm font-mono">// join_dark_ops_network</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-muted mb-1.5 font-mono uppercase">Nome</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
              placeholder="Seu nome"
              required
              minLength={2}
            />
          </div>

          <div>
            <label className="block text-xs text-muted mb-1.5 font-mono uppercase">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              placeholder="seu@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-xs text-muted mb-1.5 font-mono uppercase">Senha</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pr-10"
                placeholder="Mínimo 6 caracteres"
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 font-mono">
            <UserPlus className="w-4 h-4" />
            {loading ? 'REGISTRANDO...' : 'CRIAR CONTA'}
          </button>
        </form>

        <p className="text-center text-sm text-muted mt-6 font-mono">
          Já tem acesso?{' '}
          <Link href="/login" className="text-primary hover:text-primary-hover">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
