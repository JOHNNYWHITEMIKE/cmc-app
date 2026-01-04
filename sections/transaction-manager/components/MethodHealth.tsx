import React from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  RefreshCw,
  Settings,
  Activity,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

type HealthStatus = 'healthy' | 'degraded' | 'disconnected';

interface PaymentMethodHealth {
  paymentMethodId: string;
  paymentMethodName: string;
  status: HealthStatus;
  lastTransactionAt?: string;
  last24hSuccessRate: number;
  last24hTransactionCount: number;
  last24hFailureCount: number;
  errorMessage?: string;
  lastCheckedAt: string;
}

interface MethodHealthProps {
  methods: PaymentMethodHealth[];
  onReconnect: (methodId: string) => void;
  onViewSettings: (methodId: string) => void;
}

const STATUS_CONFIG: Record<HealthStatus, { label: string; color: string; bgColor: string; icon: React.ElementType }> = {
  healthy: {
    label: 'Healthy',
    color: 'text-emerald-600 dark:text-emerald-400',
    bgColor: 'bg-emerald-100 dark:bg-emerald-900/50',
    icon: CheckCircle2,
  },
  degraded: {
    label: 'Degraded',
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-100 dark:bg-amber-900/50',
    icon: AlertTriangle,
  },
  disconnected: {
    label: 'Disconnected',
    color: 'text-red-600 dark:text-red-400',
    bgColor: 'bg-red-100 dark:bg-red-900/50',
    icon: XCircle,
  },
};

const METHOD_ICONS: Record<string, string> = {
  wise: '💸',
  crypto: '₿',
  ach: '🏦',
  'stripe-connect': '💳',
};

const formatTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const MethodHealth: React.FC<MethodHealthProps> = ({
  methods,
  onReconnect,
  onViewSettings,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
          Payment Method Health
        </h2>
        <div className="text-xs text-stone-500 dark:text-stone-400">
          Last checked: {formatTimeAgo(methods[0]?.lastCheckedAt || new Date().toISOString())}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {methods.map((method) => {
          const statusConfig = STATUS_CONFIG[method.status];
          const StatusIcon = statusConfig.icon;
          const isDisconnected = method.status === 'disconnected';

          return (
            <div
              key={method.paymentMethodId}
              className={`bg-white dark:bg-stone-900 rounded-xl border p-5 transition-all ${
                isDisconnected
                  ? 'border-red-200 dark:border-red-800'
                  : method.status === 'degraded'
                  ? 'border-amber-200 dark:border-amber-800'
                  : 'border-stone-200 dark:border-stone-700'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-2xl">
                    {METHOD_ICONS[method.paymentMethodId] || '💰'}
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 dark:text-stone-100">
                      {method.paymentMethodName}
                    </h3>
                    <div className={`flex items-center gap-1.5 text-sm ${statusConfig.color}`}>
                      <StatusIcon className="w-4 h-4" />
                      {statusConfig.label}
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              {!isDisconnected && (
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {/* Success Rate */}
                  <div className="bg-stone-50 dark:bg-stone-800/50 rounded-lg p-3">
                    <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400 mb-1">
                      <Activity className="w-3.5 h-3.5" />
                      Success Rate
                    </div>
                    <div className="flex items-center gap-1">
                      <span className={`text-lg font-bold ${
                        method.last24hSuccessRate >= 95 
                          ? 'text-emerald-600 dark:text-emerald-400' 
                          : method.last24hSuccessRate >= 80
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}>
                        {method.last24hSuccessRate.toFixed(1)}%
                      </span>
                      {method.last24hSuccessRate >= 95 ? (
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                  </div>

                  {/* Transactions */}
                  <div className="bg-stone-50 dark:bg-stone-800/50 rounded-lg p-3">
                    <div className="text-xs text-stone-500 dark:text-stone-400 mb-1">
                      Last 24h
                    </div>
                    <div className="text-lg font-bold text-stone-900 dark:text-stone-100">
                      {method.last24hTransactionCount}
                      <span className="text-sm font-normal text-stone-500 dark:text-stone-400 ml-1">
                        txns
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Last Transaction */}
              {method.lastTransactionAt && !isDisconnected && (
                <div className="text-xs text-stone-500 dark:text-stone-400 mb-4">
                  Last transaction: {formatTimeAgo(method.lastTransactionAt)}
                </div>
              )}

              {/* Error Message */}
              {method.errorMessage && (
                <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-3 mb-4">
                  <p className="text-xs text-amber-700 dark:text-amber-400">
                    {method.errorMessage}
                  </p>
                </div>
              )}

              {/* Disconnected State */}
              {isDisconnected && (
                <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-4 text-center">
                  <XCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
                  <p className="text-sm text-red-700 dark:text-red-400">
                    Connection lost. Please reconnect to resume payments.
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                {isDisconnected ? (
                  <button
                    onClick={() => onReconnect(method.paymentMethodId)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Reconnect
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => onViewSettings(method.paymentMethodId)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 font-medium rounded-lg hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
