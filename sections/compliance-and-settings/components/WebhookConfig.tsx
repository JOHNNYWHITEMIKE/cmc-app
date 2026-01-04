import { 
  Webhook, 
  Plus,
  Play,
  Pause,
  Trash2,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  Copy,
  Eye,
  EyeOff,
  Zap
} from 'lucide-react';
import { useState } from 'react';
import type { WebhookEndpoint, WebhookDelivery, WebhookEventType } from '../../../../product/sections/compliance-and-settings/types';

export interface WebhookConfigProps {
  endpoints: WebhookEndpoint[];
  deliveries: WebhookDelivery[];
  onCreateEndpoint?: () => void;
  onDeleteEndpoint?: (endpointId: string) => void;
  onTestEndpoint?: (endpointId: string) => void;
  onToggleEndpoint?: (endpointId: string, active: boolean) => void;
}

// Event labels for display (used in endpoint details)
const _eventLabels: Record<WebhookEventType, string> = {
  'transaction.completed': 'Transaction Completed',
  'transaction.failed': 'Transaction Failed',
  'transaction.disputed': 'Transaction Disputed',
  'refund.created': 'Refund Created',
  'method.connected': 'Method Connected',
  'method.disconnected': 'Method Disconnected',
  'compliance.action_needed': 'Compliance Action Needed',
};
void _eventLabels; // Suppress unused warning

const statusConfig = {
  active: { label: 'Active', icon: CheckCircle, className: 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30' },
  paused: { label: 'Paused', icon: Pause, className: 'text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/30' },
  failing: { label: 'Failing', icon: XCircle, className: 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30' },
};

const deliveryStatusConfig = {
  success: { icon: CheckCircle, className: 'text-emerald-500' },
  failed: { icon: XCircle, className: 'text-red-500' },
  pending: { icon: Clock, className: 'text-amber-500' },
};

export function WebhookConfig({ 
  endpoints, 
  deliveries,
  onCreateEndpoint,
  onDeleteEndpoint,
  onTestEndpoint,
  onToggleEndpoint
}: WebhookConfigProps) {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
              Webhooks
            </h1>
            <p className="mt-1 text-stone-600 dark:text-stone-400">
              Receive real-time notifications for events
            </p>
          </div>
          <button 
            onClick={onCreateEndpoint}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Endpoint
          </button>
        </div>

        {/* Endpoints */}
        <div className="space-y-4">
          {endpoints.map((endpoint) => (
            <EndpointCard 
              key={endpoint.id}
              endpoint={endpoint}
              onDelete={() => onDeleteEndpoint?.(endpoint.id)}
              onTest={() => onTestEndpoint?.(endpoint.id)}
              onToggle={(active) => onToggleEndpoint?.(endpoint.id, active)}
            />
          ))}
        </div>

        {/* Empty State */}
        {endpoints.length === 0 && (
          <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800 p-12 text-center">
            <div className="w-16 h-16 bg-stone-100 dark:bg-stone-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Webhook className="w-8 h-8 text-stone-400" />
            </div>
            <h3 className="text-lg font-medium text-stone-900 dark:text-stone-100 mb-2">
              No webhooks configured
            </h3>
            <p className="text-stone-500 dark:text-stone-400 mb-6 max-w-md mx-auto">
              Set up webhooks to receive real-time notifications about transactions, compliance, and more.
            </p>
            <button 
              onClick={onCreateEndpoint}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Your First Endpoint
            </button>
          </div>
        )}

        {/* Recent Deliveries */}
        {deliveries.length > 0 && (
          <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
            <div className="p-5 border-b border-stone-200 dark:border-stone-800">
              <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                Recent Deliveries
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800">
                    <th className="text-left px-5 py-3 text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                      Event
                    </th>
                    <th className="text-left px-5 py-3 text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-left px-5 py-3 text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                      Response
                    </th>
                    <th className="text-left px-5 py-3 text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {deliveries.slice(0, 10).map((delivery) => {
                    const status = deliveryStatusConfig[delivery.status];
                    const StatusIcon = status.icon;
                    return (
                      <tr key={delivery.id} className="hover:bg-stone-50 dark:hover:bg-stone-800/50">
                        <td className="px-5 py-4">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-stone-100 dark:bg-stone-800 rounded text-xs font-mono text-stone-700 dark:text-stone-300">
                            <Zap className="w-3 h-3" />
                            {delivery.event}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`inline-flex items-center gap-1 ${status.className}`}>
                            <StatusIcon className="w-4 h-4" />
                            <span className="text-sm capitalize">{delivery.status}</span>
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="text-sm text-stone-600 dark:text-stone-400">
                            {delivery.statusCode ? (
                              <>
                                <span className={delivery.statusCode < 300 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}>
                                  {delivery.statusCode}
                                </span>
                                {delivery.responseTime && (
                                  <span className="text-stone-400 dark:text-stone-500 ml-2">
                                    {delivery.responseTime}ms
                                  </span>
                                )}
                              </>
                            ) : (
                              <span className="text-stone-400">—</span>
                            )}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="text-sm text-stone-500 dark:text-stone-400">
                            {new Date(delivery.timestamp).toLocaleString()}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function EndpointCard({ 
  endpoint, 
  onDelete, 
  onTest, 
  onToggle 
}: { 
  endpoint: WebhookEndpoint; 
  onDelete: () => void;
  onTest: () => void;
  onToggle: (active: boolean) => void;
}) {
  const [showSecret, setShowSecret] = useState(false);
  const status = statusConfig[endpoint.status];
  const StatusIcon = status.icon;

  return (
    <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${status.className}`}>
                <StatusIcon className="w-3 h-3" />
                {status.label}
              </span>
              <span className="text-xs text-stone-400 dark:text-stone-500">
                {endpoint.successRate}% success rate
              </span>
            </div>
            <p className="font-mono text-sm text-stone-900 dark:text-stone-100 truncate">
              {endpoint.url}
            </p>
            {endpoint.description && (
              <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
                {endpoint.description}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 ml-4">
            <button 
              onClick={onTest}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              Test
            </button>
            <button 
              onClick={() => onToggle(endpoint.status !== 'active')}
              className={`p-1.5 rounded-lg transition-colors ${
                endpoint.status === 'active' 
                  ? 'text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/30' 
                  : 'text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/30'
              }`}
            >
              {endpoint.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button 
              onClick={onDelete}
              className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Secret */}
        <div className="flex items-center gap-2 mb-4 p-3 bg-stone-50 dark:bg-stone-800/50 rounded-lg">
          <span className="text-xs font-medium text-stone-500 dark:text-stone-400">Signing Secret:</span>
          <code className="text-xs font-mono text-stone-600 dark:text-stone-400 flex-1">
            {showSecret ? endpoint.secret : '•'.repeat(24)}
          </code>
          <button 
            onClick={() => setShowSecret(!showSecret)}
            className="p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors"
          >
            {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
          <button className="p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 transition-colors">
            <Copy className="w-4 h-4" />
          </button>
        </div>

        {/* Events */}
        <div>
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-2">Subscribed Events</p>
          <div className="flex flex-wrap gap-1.5">
            {endpoint.events.map((event) => (
              <span 
                key={event}
                className="px-2 py-1 bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 text-xs rounded-lg font-mono"
              >
                {event}
              </span>
            ))}
          </div>
        </div>

        {/* Last triggered */}
        {endpoint.lastTriggeredAt && (
          <p className="text-xs text-stone-400 dark:text-stone-500 mt-4">
            Last triggered {new Date(endpoint.lastTriggeredAt).toLocaleString()}
          </p>
        )}
      </div>
    </div>
  );
}

export default WebhookConfig;
