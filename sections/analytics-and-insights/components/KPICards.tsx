import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  CreditCard,
  CheckCircle,
  ArrowUpRight,
} from 'lucide-react';
import type { AnalyticsKPIs, KPIMetric } from '../../../../product/sections/analytics-and-insights/types';

interface KPICardsProps {
  kpis: AnalyticsKPIs;
}

function formatValue(metric: KPIMetric): string {
  switch (metric.format) {
    case 'currency':
      return `$${metric.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    case 'percentage':
      return `${metric.value}%`;
    default:
      return metric.value.toLocaleString();
  }
}

interface KPICardProps {
  label: string;
  metric: KPIMetric;
  icon: React.ReactNode;
  accentColor: string;
}

function KPICard({ label, metric, icon, accentColor }: KPICardProps) {
  const isPositive = metric.changeDirection === 'up';
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  
  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 p-5 transition-all hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className={`p-2.5 rounded-lg ${accentColor}`}>
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium ${
          isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
        }`}>
          <TrendIcon className="w-4 h-4" />
          <span>{Math.abs(metric.change)}%</span>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-2xl font-bold text-stone-900 dark:text-white">
          {formatValue(metric)}
        </p>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">{label}</p>
      </div>
    </div>
  );
}

export function KPICards({ kpis }: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <KPICard
        label="Total Revenue"
        metric={kpis.totalRevenue}
        icon={<DollarSign className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
        accentColor="bg-blue-100 dark:bg-blue-900/30"
      />
      <KPICard
        label="Transactions"
        metric={kpis.transactionCount}
        icon={<CreditCard className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />}
        accentColor="bg-emerald-100 dark:bg-emerald-900/30"
      />
      <KPICard
        label="Success Rate"
        metric={kpis.successRate}
        icon={<CheckCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />}
        accentColor="bg-amber-100 dark:bg-amber-900/30"
      />
      <KPICard
        label="Avg. Transaction"
        metric={kpis.averageTransaction}
        icon={<ArrowUpRight className="w-5 h-5 text-violet-600 dark:text-violet-400" />}
        accentColor="bg-violet-100 dark:bg-violet-900/30"
      />
    </div>
  );
}
