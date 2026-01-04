import { CheckCircle, XCircle, TrendingUp, Trophy, DollarSign, Users } from 'lucide-react';
import type { MethodPerformanceData, PaymentMethodMetrics } from '../../../../product/sections/analytics-and-insights/types';

interface MethodPerformanceProps {
  data: MethodPerformanceData;
  onMethodClick?: (methodId: string) => void;
}

export function MethodPerformance({ data, onMethodClick }: MethodPerformanceProps) {
  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const getMethodIcon = (methodId: string) => {
    switch (methodId) {
      case 'wise':
        return '🌍';
      case 'crypto':
        return '₿';
      case 'ach':
        return '🏦';
      case 'paypal':
        return '💳';
      default:
        return '💰';
    }
  };

  const getSuccessRateColor = (rate: number) => {
    if (rate >= 98) return 'text-emerald-600 dark:text-emerald-400';
    if (rate >= 95) return 'text-blue-600 dark:text-blue-400';
    if (rate >= 90) return 'text-amber-600 dark:text-amber-400';
    return 'text-red-600 dark:text-red-400';
  };

  const sortedMethods = [...data.methods].sort((a, b) => b.revenue - a.revenue);
  const totalRevenue = data.methods.reduce((sum, m) => sum + m.revenue, 0);

  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-stone-900 dark:text-white">Method Performance</h3>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            Compare your payment methods
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
          <Trophy className="w-4 h-4 text-emerald-500" />
          <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
            Top: {data.methods.find(m => m.paymentMethodId === data.topPerformer.byRevenue)?.paymentMethodName}
          </span>
        </div>
      </div>

      {/* Methods Grid */}
      <div className="space-y-4">
        {sortedMethods.map((method: PaymentMethodMetrics) => {
          const revenuePercentage = (method.revenue / totalRevenue) * 100;
          const isTop = method.paymentMethodId === data.topPerformer.byRevenue;
          
          return (
            <div
              key={method.paymentMethodId}
              onClick={() => onMethodClick?.(method.paymentMethodId)}
              className={`p-4 rounded-lg border transition-all cursor-pointer ${
                isTop 
                  ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-900/10 hover:bg-emerald-50 dark:hover:bg-emerald-900/20'
                  : 'border-stone-100 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-700/50'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Method Icon */}
                <div className="text-2xl">{getMethodIcon(method.paymentMethodId)}</div>
                
                {/* Method Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-stone-900 dark:text-white">
                      {method.paymentMethodName}
                    </h4>
                    {isTop && (
                      <span className="px-1.5 py-0.5 text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded">
                        Top Performer
                      </span>
                    )}
                  </div>
                  
                  {/* Stats Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
                    <div>
                      <p className="text-xs text-stone-500 dark:text-stone-400">Revenue</p>
                      <p className="text-sm font-semibold text-stone-900 dark:text-white flex items-center gap-1">
                        <DollarSign className="w-3 h-3 text-stone-400" />
                        {formatCurrency(method.revenue)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 dark:text-stone-400">Transactions</p>
                      <p className="text-sm font-semibold text-stone-900 dark:text-white">
                        {method.transactionCount}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 dark:text-stone-400">Success Rate</p>
                      <p className={`text-sm font-semibold flex items-center gap-1 ${getSuccessRateColor(method.successRate)}`}>
                        {method.successRate >= 95 
                          ? <CheckCircle className="w-3 h-3" />
                          : <XCircle className="w-3 h-3" />
                        }
                        {method.successRate}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 dark:text-stone-400">Customers</p>
                      <p className="text-sm font-semibold text-stone-900 dark:text-white flex items-center gap-1">
                        <Users className="w-3 h-3 text-stone-400" />
                        {method.customerCount}
                      </p>
                    </div>
                  </div>

                  {/* Revenue Bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 mb-1">
                      <span>Share of revenue</span>
                      <span>{revenuePercentage.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 bg-stone-100 dark:bg-stone-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${
                          isTop ? 'bg-emerald-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${revenuePercentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-stone-600 dark:text-stone-400">
            {data.methods.length} active methods
          </span>
          <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="w-4 h-4" />
            <span>All methods performing well</span>
          </div>
        </div>
      </div>
    </div>
  );
}
