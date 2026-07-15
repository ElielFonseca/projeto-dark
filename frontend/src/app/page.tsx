'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Shield,
  ChevronDown,
  BookOpen,
  Zap,
  Target,
  Star,
  Crosshair,
} from 'lucide-react';
import LandingBackground from '@/components/LandingBackground';
import LoginForm from '@/components/LoginForm';
import ThemeToggle from '@/components/ThemeToggle';
import { getToken, getUser } from '@/lib/api';
import type { User } from '@/types';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const token = getToken();
    if (!token) {
      if (window.location.hash === '#login') {
        setTimeout(() => {
          document.getElementById('login')?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
      return;
    }

    const user = getUser<User>();
    if (user?.role === 'ADMIN') {
      router.replace('/admin');
    } else {
      router.replace('/dashboard');
    }
  }, [router]);

  function scrollToLogin() {
    document.getElementById('login')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="relative">
      <LandingBackground />

      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Seção de boas-vindas */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <div className="max-w-3xl text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-mono mb-8">
            <Zap className="w-3.5 h-3.5" />
            DARK OPS PORTAL
          </div>

          <div className="flex justify-center mb-6">
            <Shield className="w-20 h-20 text-primary animate-float" />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-mono glow-text mb-6 leading-tight">
            Bem-vindo ao{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">
              Projeto Dark Web
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-muted leading-relaxed mb-4 max-w-2xl mx-auto">
            Seu portal seguro para organizar{' '}
            <strong className="text-foreground">operações</strong> — cada tarefa é
            um livro no seu arsenal. Crie, acompanhe e conclua missões enquanto
            sobe de nível ganhando <span className="text-warning font-semibold">XP</span>.
          </p>

          <p className="text-sm text-muted/80 font-mono mb-12 max-w-xl mx-auto">
            // gerencie tasks · ganhe experiência · evolua como operador
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16 max-w-2xl mx-auto">
            <div className="card-interactive py-5 px-4 text-center">
              <BookOpen className="w-8 h-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-sm mb-1">Suas Operações</h3>
              <p className="text-xs text-muted">
                Cada task é um livro — organize suas missões do dia a dia
              </p>
            </div>
            <div className="card-interactive py-5 px-4 text-center">
              <Zap className="w-8 h-8 text-accent mx-auto mb-3" />
              <h3 className="font-semibold text-sm mb-1">Ganhe XP</h3>
              <p className="text-xs text-muted">
                Avance tarefas e conclua operações para subir de nível
              </p>
            </div>
            <div className="card-interactive py-5 px-4 text-center">
              <Target className="w-8 h-8 text-success mx-auto mb-3" />
              <h3 className="font-semibold text-sm mb-1">Evolua</h3>
              <p className="text-xs text-muted">
                Acompanhe seu progresso e mantenha o foco nas metas
              </p>
            </div>
          </div>

          <button
            onClick={scrollToLogin}
            className="group flex flex-col items-center gap-2 mx-auto text-muted hover:text-primary transition-colors"
          >
            <span className="text-xs font-mono uppercase tracking-widest">
              Role para entrar
            </span>
            <div className="p-2 rounded-full border border-border group-hover:border-primary/50 animate-bounce">
              <ChevronDown className="w-5 h-5" />
            </div>
          </button>
        </div>
      </section>

      {/* Divisor visual */}
      <div className="relative z-10 flex items-center justify-center py-8">
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <Crosshair className="w-5 h-5 text-primary mx-4" />
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      </div>

      {/* Seção de login */}
      <section
        id="login"
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20"
      >
        <div className="text-center mb-10 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Star className="w-4 h-4 text-warning fill-warning" />
            <p className="text-sm font-mono text-muted uppercase tracking-widest">
              Área de acesso
            </p>
            <Star className="w-4 h-4 text-warning fill-warning" />
          </div>
          <h2 className="text-3xl font-bold font-mono">
            DARK<span className="text-primary">OPS</span>
          </h2>
        </div>

        <LoginForm />
      </section>
    </div>
  );
}
