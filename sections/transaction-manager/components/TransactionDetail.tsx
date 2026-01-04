import React from 'react';
import { 
  X, 
  Copy, 
  ExternalLink, 
  RotateCcw,
  AlertTriangle,
  Clock,
  CheckCircle2,
  XCircle,
  FileText,
  User,
  CreditCard,
  Calendar,
  ArrowRight
} from 'lucide-react';

type TransactionStatus = 'pending' | 'completed' | 'failed' | 'disputed' | 'refunded';

interface Transaction {
  id: string;
  paymentMethodId: string;
  paymentMethodName: string;
  amount: number;
  currency: string;
  status: TransactionStatus;
  externalId: string;
  customerName: string;
  customerEmail?: string;
  description: string;
  metadata?: Record<string, string>;
  processingFees: number;
  netAmount: number;
  initiatedAt: string;
  completedAt?: string;
  failureReason?: string;
}

interface TimelineEvent {
  id: string;
  type: string;
  description: string;
  timestamp: string;
}

interface TransactionDetailProps {
  transaction: Transaction;
  timeline: TimelineEvent[];
  isOpen: boolean;
  onClose: () => void;
  onRefund: () => void;
  onDispute: () => void;
}

const STATUS_CONFIG: Record<TransactionStatus, { label: string; color: string; bgColor: string; icon: React.ElementType }> = {
  pending: {
    label: 'Pending',
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-100 dark:bg-amber-900/50',
    icon: Clock,
  },
  completed: {
    label: 'Completed',
    color: 'text-emerald-600 dark:text-emerald-400',
    bgColor: 'bg-emerald-100 dark:bg-emerald-900/50',
    icon: CheckCircle2,
  },
  failed: {
    label: 'Failed',
    color: 'text-red-600 dark:text-red-400',
    bgColor: 'bg-red-100 dark:bg-red-900/50',
    icon: XCircle,
  },
  disputed: {
    label: 'Disputed',
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-100 dark:bg-orange-900/50',
    icon: AlertTriangle,
  },
  refunded: {
    label: 'Refunded',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-100 dark:bg-purple-900/50',
    icon: RotateCcw,
  },
};

const METHOD_ICONS: Record<string, string> = {
  wise: '💸',
  crypto: '₿',
  ach: '🏦',
  'stripe-connect': '💳',
};

const formatCurrency = (amount: number, currency: string = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

const formatTimelineDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

export const TransactionDetail: React.FC<TransactionDetailProps> = ({
  transaction,
  timeline,
  isOpen,
  onClose,
  onRefund,
  onDispute,
}) => {
  if (!isOpen) return null;

  const statusConfig = STATUS_CONFIG[transaction.status];
  const StatusIcon = statusConfig.icon;

  const handleCopyId = (id: string) => {
    navigator.clipboard.writeText(id);
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-lg bg-white dark:bg-stone-900 shadow-2xl z-50 overflow-y-auto animate-slide-in-right">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-700 px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full ${statusConfig.bgColor} flex items-center justify-center`}>
              <StatusIcon className={`w-5 h-5 ${statusConfig.color}`} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                Transaction Details
              </h2>
              <p className="text-sm text-stone-500 dark:text-stone-400">
                {statusConfig.label}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5 text-stone-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Amount Header */}
          <div className="text-center py-4">
            <div className="text-4xl font-bold text-stone-900 dark:text-stone-100 mb-1">
              {formatCurrency(transaction.amount, transaction.currency)}
            </div>
            <div className="text-sm text-stone-500 dark:text-stone-400">
              Net: {formatCurrency(transaction.netAmount, transaction.currency)}
              <span className="mx-2">•</span>
              Fees: {formatCurrency(transaction.processingFees, transaction.currency)}
            </div>
          </div>

          {/* Customer Info */}
          <div className="bg-stone-50 dark:bg-stone-800/50 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="font-medium text-stone-900 dark:text-stone-100">
                  {transaction.customerName}
                </div>
                {transaction.customerEmail && (
                  <div className="text-sm text-stone-500 dark:text-stone-400">
                    {transaction.customerEmail}
                  </div>
                )}
              </div>
            </div>
            <div className="text-sm text-stone-600 dark:text-stone-400 pl-13">
              {transaction.description}
            </div>
          </div>

          {/* Details Grid */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">
              Transaction Details
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Payment Method */}
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                  <CreditCard className="w-3.5 h-3.5" />
                  Payment Method
                </div>
                <div className="flex items-center gap-2 font-medium text-stone-900 dark:text-stone-100">
                  <span>{METHOD_ICONS[transaction.paymentMethodId] || '💰'}</span>
                  {transaction.paymentMethodName}
                </div>
              </div>

              {/* Date */}
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                  <Calendar className="w-3.5 h-3.5" />
                  Initiated
                </div>
                <div className="font-medium text-stone-900 dark:text-stone-100 text-sm">
                  {formatDate(transaction.initiatedAt)}
                </div>
              </div>

              {/* Transaction ID */}
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                  <FileText className="w-3.5 h-3.5" />
                  Transaction ID
                </div>
                <button
                  onClick={() => handleCopyId(transaction.id)}
                  className="flex items-center gap-1.5 font-mono text-sm text-stone-900 dark:text-stone-100 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {transaction.id}
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* External ID */}
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                  <ExternalLink className="w-3.5 h-3.5" />
                  External ID
                </div>
                <button
                  onClick={() => handleCopyId(transaction.externalId)}
                  className="flex items-center gap-1.5 font-mono text-sm text-stone-900 dark:text-stone-100 hover:text-blue-600 dark:hover:text-blue-400 truncate"
                >
                  {transaction.externalId}
                  <Copy className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>
          </div>

          {/* Metadata */}
          {transaction.metadata && Object.keys(transaction.metadata).length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                Additional Info
              </h3>
              <div className="bg-stone-50 dark:bg-stone-800/50 rounded-lg p-4 space-y-2">
                {Object.entries(transaction.metadata).map(([key, value]) => (
                  <div key={key} className="flex justify-between text-sm">
                    <span className="text-stone-500 dark:text-stone-400 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').replace(/_/g, ' ')}
                    </span>
                    <span className="font-medium text-stone-900 dark:text-stone-100">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Error Message */}
          {transaction.failureReason && (
            <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-red-700 dark:text-red-400 mb-1">
                    Transaction Failed
                  </h4>
                  <p className="text-sm text-red-600 dark:text-red-400/80">
                    {transaction.failureReason}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Timeline */}
          {timeline.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                Activity Timeline
              </h3>
              <div className="relative pl-6 space-y-4">
                {/* Timeline line */}
                <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-stone-200 dark:bg-stone-700" />
                
                {timeline.map((event, index) => (
                  <div key={event.id} className="relative">
                    {/* Timeline dot */}
                    <div className={`absolute -left-4 w-4 h-4 rounded-full border-2 border-white dark:border-stone-900 ${
                      index === 0 ? 'bg-blue-500' : 'bg-stone-300 dark:bg-stone-600'
                    }`} />
                    
                    <div className="text-sm">
                      <div className="font-medium text-stone-900 dark:text-stone-100">
                        {event.description}
                      </div>
                      <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                        {formatTimelineDate(event.timestamp)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 border-t border-stone-200 dark:border-stone-700 space-y-3">
            {transaction.status === 'completed' && (
              <button
                onClick={onRefund}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 font-medium rounded-xl transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Issue Refund
              </button>
            )}
            
            {transaction.status === 'disputed' && (
              <button
                onClick={onDispute}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-orange-100 dark:bg-orange-900/50 hover:bg-orange-200 dark:hover:bg-orange-800/50 text-orange-700 dark:text-orange-400 font-medium rounded-xl transition-colors"
              >
                <AlertTriangle className="w-4 h-4" />
                Handle Dispute
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Animation styles */}
        <style>{`
          @keyframes slide-in-right {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
          .animate-slide-in-right {
            animation: slide-in-right 0.3s ease-out;
          }
        `}</style>
      </div>
    </>
  );
};
