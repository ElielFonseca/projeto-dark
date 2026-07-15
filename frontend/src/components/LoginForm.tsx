'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, Eye, EyeOff, Lock, Zap } from 'lucide-react';
import { api, setTokens, setUser } from '@/lib/api';
import { useToast } from '@/components/ToastProvider';
import type { AuthResponse } from '@/types';

interface LoginFormProps {
  showRegisterLink?: boolean;
}

export default function LoginForm({ showRegisterLink = true }: LoginFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await api<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      setTokens(data.accessToken, data.refreshToken);
      setUser(data.user);
      toast(`Bem-vindo, ${data.user.name}!`, 'success');

      router.push(data.user.role === 'ADMIN' ? '/admin' : '/dashboard');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Erro ao fazer login', 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card-static w-full max-w-md relative z-10 animate-fade-in backdrop-blur-md border-primary/20">
      <div className="text-center mb-8">
        <div className="relative inline-block mb-4">
          <Shield className="w-14 h-14 text-primary mx-auto animate-float" />
          <Zap className="w-5 h-5 text-accent absolute -top-1 -right-1" />
        </div>
        <h2 className="text-2xl font-bold glow-text font-mono tracking-tight">
          ACESSO AO SISTEMA
        </h2>
        <p className="text-muted mt-2 text-sm font-mono">
          // entre com suas credenciais
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs text-muted mb-1.5 font-mono uppercase tracking-wider">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-field font-mono text-sm"
            placeholder="operador@darkops.com"
            required
          />
        </div>

        <div>
          <label className="block text-xs text-muted mb-1.5 font-mono uppercase tracking-wider">
            Senha
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field pr-10 font-mono text-sm"
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2 font-mono"
        >
          <Lock className="w-4 h-4" />
          {loading ? 'AUTENTICANDO...' : 'ACESSAR SISTEMA'}
        </button>
      </form>

      {showRegisterLink && (
        <p className="text-center text-sm text-muted mt-6 font-mono">
          Sem acesso?{' '}
          <Link href="/register" className="text-primary hover:text-primary-hover transition-colors">
            Registrar operador
          </Link>
        </p>
      )}
    </div>
  );
}
