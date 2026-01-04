import { TrendingUp, Calendar, Zap } from 'lucide-react';
import type { RevenueTrend, RevenueDataPoint } from '../../../../product/sections/analytics-and-insights/types';

interface RevenueChartProps {
  trend: RevenueTrend;
  selectedPeriod: string;
  onPeriodChange: (period: string) => void;
  periodOptions: Array<{ value: string; label: string }>;
}

export function RevenueChart({ trend, selectedPeriod, onPeriodChange, periodOptions }: RevenueChartProps) {
  const maxRevenue = Math.max(...trend.data.map(d => d.revenue));
  
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString()}`;
  };

  // Calculate percentage height for bar
  const getBarHeight = (revenue: number) => {
    return (revenue / maxRevenue) * 100;
  };

  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-stone-900 dark:text-white">Revenue Trend</h3>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            {formatCurrency(trend.totalRevenue)} total • {formatCurrency(trend.averageDaily)}/day avg
          </p>
        </div>
        
        {/* Period Selector */}
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-stone-400" />
          <select
            value={selectedPeriod}
            onChange={(e) => onPeriodChange(e.target.value)}
            className="text-sm bg-stone-100 dark:bg-stone-700 border-0 rounded-lg px-3 py-1.5 text-stone-700 dark:text-stone-300 focus:ring-2 focus:ring-blue-500"
          >
            {periodOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Peak Day Highlight */}
      <div className="flex items-center gap-2 mb-6 px-3 py-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
        <Zap className="w-4 h-4 text-amber-500" />
        <span className="text-sm text-amber-700 dark:text-amber-300">
          Peak day: <strong>{formatDate(trend.peakDay.date)}</strong> with {formatCurrency(trend.peakDay.revenue)}
        </span>
      </div>

      {/* Chart */}
      <div className="relative h-64">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-8 w-12 flex flex-col justify-between text-right pr-2">
          <span className="text-xs text-stone-400">{formatCurrency(maxRevenue)}</span>
          <span className="text-xs text-stone-400">{formatCurrency(maxRevenue / 2)}</span>
          <span className="text-xs text-stone-400">$0</span>
        </div>

        {/* Bars */}
        <div className="ml-14 h-56 flex items-end gap-0.5 overflow-x-auto pb-6">
          {trend.data.map((point: RevenueDataPoint, idx: number) => (
            <div key={point.date} className="flex-1 min-w-[8px] max-w-[24px] group relative">
              {/* Bar */}
              <div
                className="w-full bg-blue-500 dark:bg-blue-400 rounded-t hover:bg-blue-600 dark:hover:bg-blue-300 transition-colors cursor-pointer"
                style={{ height: `${getBarHeight(point.revenue)}%` }}
              >
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                  <div className="bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-lg">
                    <p className="font-medium">{formatDate(point.date)}</p>
                    <p className="text-stone-300 dark:text-stone-600">{formatCurrency(point.revenue)}</p>
                    <p className="text-stone-400 dark:text-stone-500">{point.transactionCount} transactions</p>
                  </div>
                </div>
              </div>
              
              {/* X-axis label (show every 5th) */}
              {idx % 5 === 0 && (
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-stone-400 whitespace-nowrap">
                  {formatDate(point.date)}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-stone-100 dark:border-stone-700">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-blue-500 dark:bg-blue-400" />
          <span className="text-sm text-stone-600 dark:text-stone-400">Revenue</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-stone-500">
          <TrendingUp className="w-4 h-4 text-emerald-500" />
          <span>+14.3% vs previous period</span>
        </div>
      </div>
    </div>
  );
}
