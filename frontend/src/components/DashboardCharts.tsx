'use client';

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts';
import type { ChartData } from '@/types';

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'Pendente',
  IN_PROGRESS: 'Em Progresso',
  COMPLETED: 'Concluída',
};

/** Estilo Excel / referência: azul, vermelho, verde */
const LINE_COLORS = {
  publico: '#4472C4',
  admin: '#C0504D',
  total: '#70AD47',
  primary: '#7c3aed',
};

const tooltipStyle = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: '6px',
  color: 'var(--foreground)',
  fontSize: '11px',
};

const axisTick = { fill: 'var(--muted)', fontSize: 10 };

const gridStyle = {
  stroke: 'var(--border)',
  strokeOpacity: 0.6,
};

/** Degradê teal → azul (estilo referência) */
function getBarGradientColor(index: number, total: number) {
  const start = { r: 94, g: 234, b: 212 }; // #5eead4 teal
  const end = { r: 56, g: 189, b: 248 }; // #38bdf8 sky blue
  const t = total <= 1 ? 0 : index / (total - 1);
  const r = Math.round(start.r + (end.r - start.r) * t);
  const g = Math.round(start.g + (end.g - start.g) * t);
  const b = Math.round(start.b + (end.b - start.b) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

const STATUS_ORDER = ['PENDING', 'IN_PROGRESS', 'COMPLETED'] as const;

interface DashboardChartsProps {
  charts: ChartData;
}

export default function DashboardCharts({ charts }: DashboardChartsProps) {
  const opsData = STATUS_ORDER.map((status) => ({
    name: STATUS_LABELS[status],
    value: charts.operationsByStatus.find((o) => o.status === status)?.count ?? 0,
  }));

  const hasOperations = opsData.some((o) => o.value > 0);

  const originByMonth = charts.usersOriginByMonth ?? [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 mt-8 sm:mt-10">
      {/* Novos usuários — linha única */}
      <div className="card-static animate-fade-in p-5 pt-4">
        <h3 className="text-xs font-semibold text-muted mb-2 text-center uppercase tracking-wide">
          Novos usuários por mês
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart
            data={charts.usersByMonth}
            margin={{ top: 12, right: 20, left: 0, bottom: 8 }}
          >
            <CartesianGrid {...gridStyle} strokeDasharray="0" vertical horizontal />
            <XAxis
              dataKey="month"
              tick={axisTick}
              interval={0}
              angle={-35}
              textAnchor="end"
              height={48}
            />
            <YAxis tick={axisTick} allowDecimals={false} width={32} />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend
              wrapperStyle={{ fontSize: '10px', paddingTop: '4px' }}
              iconType="line"
              iconSize={14}
            />
            <Line
              type="monotone"
              dataKey="count"
              name="Novos usuários"
              stroke={LINE_COLORS.primary}
              strokeWidth={3}
              dot={{ r: 4, fill: LINE_COLORS.primary, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Origem — múltiplas linhas (estilo referência) */}
      <div className="card-static animate-fade-in p-5 pt-4">
        <h3 className="text-xs font-semibold text-muted mb-2 text-center uppercase tracking-wide">
          Origem dos usuários por mês
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart
            data={originByMonth}
            margin={{ top: 12, right: 8, left: 0, bottom: 8 }}
          >
            <CartesianGrid {...gridStyle} strokeDasharray="0" vertical horizontal />
            <XAxis
              dataKey="month"
              tick={axisTick}
              interval={0}
              angle={-35}
              textAnchor="end"
              height={48}
            />
            <YAxis tick={axisTick} allowDecimals={false} width={32} />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend
              layout="vertical"
              align="right"
              verticalAlign="middle"
              wrapperStyle={{ fontSize: '10px', right: -4 }}
              iconType="line"
              iconSize={14}
            />
            <Line
              type="monotone"
              dataKey="publico"
              name="Cadastro público"
              stroke={LINE_COLORS.publico}
              strokeWidth={3}
              dot={{ r: 4, fill: LINE_COLORS.publico, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="admin"
              name="Criado pelo admin"
              stroke={LINE_COLORS.admin}
              strokeWidth={3}
              dot={{ r: 4, fill: LINE_COLORS.admin, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="total"
              name="Total"
              stroke={LINE_COLORS.total}
              strokeWidth={3}
              dot={{ r: 4, fill: LINE_COLORS.total, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {hasOperations && (
        <div className="card-static animate-fade-in lg:col-span-2 p-5 pt-4">
          <h3 className="text-xs font-semibold text-muted mb-2 text-center uppercase tracking-wide">
            Operações por status
          </h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={opsData}
              margin={{ top: 16, right: 24, left: 8, bottom: 8 }}
              barCategoryGap="20%"
            >
              <CartesianGrid
                {...gridStyle}
                strokeDasharray="0"
                vertical={false}
                horizontal
              />
              <XAxis
                dataKey="name"
                tick={axisTick}
                interval={0}
                axisLine={{ stroke: 'var(--border)' }}
                tickLine={false}
              />
              <YAxis
                tick={axisTick}
                allowDecimals={false}
                width={36}
                axisLine={{ stroke: 'var(--border)' }}
                tickLine={false}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                cursor={{ fill: 'var(--primary)', opacity: 0.06 }}
              />
              <Bar dataKey="value" name="Operações" maxBarSize={72} radius={0}>
                {opsData.map((_, i) => (
                  <Cell
                    key={`cell-${i}`}
                    fill={getBarGradientColor(i, opsData.length)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
