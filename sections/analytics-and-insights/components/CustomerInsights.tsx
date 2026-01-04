import { Users, MapPin, TrendingUp, Star } from 'lucide-react';
import type { CustomerInsightsData, CustomerSegmentData, TopRegion, PaymentPreference } from '../../../../product/sections/analytics-and-insights/types';

interface CustomerInsightsProps {
  data: CustomerInsightsData;
}

export function CustomerInsights({ data }: CustomerInsightsProps) {
  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString()}`;
  };

  const getMethodIcon = (methodId: string) => {
    switch (methodId) {
      case 'wise': return '🌍';
      case 'crypto': return '₿';
      case 'ach': return '🏦';
      case 'paypal': return '💳';
      default: return '💰';
    }
  };

  const segments = Object.values(data.segments);

  return (
    <div className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Users className="w-5 h-5 text-blue-500" />
        <h3 className="text-lg font-semibold text-stone-900 dark:text-white">Customer Insights</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Payment Preferences */}
        <div>
          <h4 className="text-sm font-medium text-stone-700 dark:text-stone-300 mb-4">
            Payment Preferences
          </h4>
          <div className="space-y-3">
            {data.paymentPreferences.map((pref: PaymentPreference) => (
              <div key={pref.paymentMethodId} className="flex items-center gap-3">
                <span className="text-xl">{getMethodIcon(pref.paymentMethodId)}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-stone-900 dark:text-white">
                      {pref.paymentMethodName}
                    </span>
                    <span className="text-sm text-stone-600 dark:text-stone-400">
                      {pref.percentage}%
                    </span>
                  </div>
                  <div className="h-2 bg-stone-100 dark:bg-stone-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 rounded-full transition-all"
                      style={{ width: `${pref.percentage}%` }}
                    />
                  </div>
                </div>
                <span className="text-xs text-stone-500 dark:text-stone-400 w-20 text-right">
                  {pref.customerCount} users
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Segments */}
        <div>
          <h4 className="text-sm font-medium text-stone-700 dark:text-stone-300 mb-4">
            Customer Segments
          </h4>
          <div className="space-y-3">
            {segments.map((segment: CustomerSegmentData) => (
              <div 
                key={segment.name}
                className="p-3 rounded-lg bg-stone-50 dark:bg-stone-700/50 border border-stone-100 dark:border-stone-600"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {segment.name === 'High Value' && <Star className="w-4 h-4 text-amber-500" />}
                    {segment.name === 'Returning Customers' && <TrendingUp className="w-4 h-4 text-emerald-500" />}
                    {segment.name === 'New Customers' && <Users className="w-4 h-4 text-blue-500" />}
                    <span className="font-medium text-stone-900 dark:text-white">{segment.name}</span>
                  </div>
                  <span className="text-sm text-stone-600 dark:text-stone-400">
                    {segment.count} ({segment.percentage}%)
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-stone-500 dark:text-stone-400">
                  <span>Avg: {formatCurrency(segment.averageTransactionSize)}</span>
                  <span>•</span>
                  <span>Prefers: {getMethodIcon(segment.preferredMethod)} {segment.preferredMethod}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Regions */}
      <div className="mt-6 pt-6 border-t border-stone-100 dark:border-stone-700">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4 text-stone-400" />
          <h4 className="text-sm font-medium text-stone-700 dark:text-stone-300">
            Top Regions
          </h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.topRegions.map((region: TopRegion, idx: number) => (
            <div 
              key={region.region}
              className={`px-3 py-2 rounded-lg border ${
                idx === 0 
                  ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
                  : 'bg-stone-50 dark:bg-stone-700/50 border-stone-200 dark:border-stone-600'
              }`}
            >
              <p className={`text-sm font-medium ${
                idx === 0 
                  ? 'text-blue-700 dark:text-blue-300'
                  : 'text-stone-900 dark:text-white'
              }`}>
                {region.region}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {region.transactionCount} txns • {formatCurrency(region.revenue)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
