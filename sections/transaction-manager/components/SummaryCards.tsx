import React from 'react';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface TransactionSummary {
  todayVolume: number;
  todayCount: number;
  pendingCount: number;
  pendingVolume: number;
  completedCount: number;
  completedVolume: number;
  failedCount: number;
  disputedCount: number;
  comparedToYesterday: {
    volumeChange: number;
    countChange: number;
  };
}

interface SummaryCardsProps {
  summary: TransactionSummary;
  onRefresh: () => void;
  isLoading?: boolean;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const SummaryCards: React.FC<SummaryCardsProps> = ({
  summary,
  onRefresh,
  isLoading = false,
}) => {
  const cards = [
    {
      label: "Today's Volume",
      value: formatCurrency(summary.todayVolume),
      subValue: `${summary.todayCount} transactions`,
      change: summary.comparedToYesterday.volumeChange,
      icon: TrendingUp,
      iconBg: 'bg-blue-100 dark:bg-blue-900/50',
      iconColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: 'Pending',
      value: formatCurrency(summary.pendingVolume),
      subValue: `${summary.pendingCount} awaiting`,
      icon: Clock,
      iconBg: 'bg-amber-100 dark:bg-amber-900/50',
      iconColor: 'text-amber-600 dark:text-amber-400',
    },
    {
      label: 'Completed',
      value: formatCurrency(summary.completedVolume),
      subValue: `${summary.completedCount} successful`,
      icon: CheckCircle2,
      iconBg: 'bg-emerald-100 dark:bg-emerald-900/50',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Issues',
      value: summary.failedCount + summary.disputedCount,
      subValue: `${summary.failedCount} failed, ${summary.disputedCount} disputed`,
      icon: AlertTriangle,
      iconBg: 'bg-red-100 dark:bg-red-900/50',
      iconColor: 'text-red-600 dark:text-red-400',
      isAlert: summary.failedCount + summary.disputedCount > 0,
    },
  ];

  return (
    <div className="mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
          Overview
        </h2>
        <button
          onClick={onRefresh}
          disabled={isLoading}
          className="flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`bg-white dark:bg-stone-900 rounded-xl border p-5 transition-all ${
              card.isAlert 
                ? 'border-red-200 dark:border-red-800 shadow-red-100/50 dark:shadow-red-900/20' 
                : 'border-stone-200 dark:border-stone-700'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg ${card.iconBg} flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 ${card.iconColor}`} />
              </div>
              {card.change !== undefined && (
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  card.change >= 0 
                    ? 'text-emerald-600 dark:text-emerald-400' 
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {card.change >= 0 ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  {Math.abs(card.change)}%
                </div>
              )}
            </div>
            <div className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-1">
              {card.value}
            </div>
            <div className="text-sm text-stone-500 dark:text-stone-400">
              {card.subValue}
            </div>
            <div className="text-xs text-stone-400 dark:text-stone-500 mt-1">
              {card.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
