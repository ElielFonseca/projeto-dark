import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export default function Card({ children, className = '', interactive = false }: CardProps) {
  const base = interactive ? 'card-interactive' : 'card-static';
  return <div className={`${base} ${className}`}>{children}</div>;
}
