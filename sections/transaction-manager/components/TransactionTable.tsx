import React, { useState } from 'react';
import { 
  Search, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight,
  Copy,
  MoreHorizontal,
  ExternalLink,
  RotateCcw,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowDownUp
} from 'lucide-react';

type TransactionStatus = 'pending' | 'completed' | 'failed' | 'disputed' | 'refunded';

interface Transaction {
  id: string;
  paymentMethodId: string;
  paymentMethodName: string;
  amount: number;
  currency: string;
  status: TransactionStatus;
  customerName: string;
  customerEmail?: string;
  description: string;
  processingFees: number;
  netAmount: number;
  initiatedAt: string;
}

interface TransactionFilters {
  status: TransactionStatus | 'all';
  paymentMethodId: string;
  dateRange: string;
  searchQuery: string;
}

interface FilterOption {
  value: string;
  label: string;
}

interface TransactionTableProps {
  transactions: Transaction[];
  filters: TransactionFilters;
  filterOptions: {
    statusOptions: FilterOption[];
    methodOptions: FilterOption[];
    dateRangeOptions: FilterOption[];
  };
  onFilterChange: (filters: TransactionFilters) => void;
  onTransactionSelect: (transactionId: string) => void;
  onRefund: (transactionId: string) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const STATUS_CONFIG: Record<TransactionStatus, { label: string; color: string; icon: React.ElementType }> = {
  pending: {
    label: 'Pending',
    color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400',
    icon: Clock,
  },
  completed: {
    label: 'Completed',
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400',
    icon: CheckCircle2,
  },
  failed: {
    label: 'Failed',
    color: 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400',
    icon: XCircle,
  },
  disputed: {
    label: 'Disputed',
    color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-400',
    icon: AlertTriangle,
  },
  refunded: {
    label: 'Refunded',
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-400',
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
  const date = new Date(dateString);
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  
  if (isToday) {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
};

export const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
  filters,
  filterOptions,
  onFilterChange,
  onTransactionSelect,
  onRefund,
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyId = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFilterChange = (key: keyof TransactionFilters, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-700 overflow-hidden">
      {/* Filters Bar */}
      <div className="p-4 border-b border-stone-200 dark:border-stone-700">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={filters.searchQuery}
              onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:border-blue-500 focus:outline-none text-sm"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-sm cursor-pointer focus:border-blue-500 focus:outline-none"
            >
              {filterOptions.statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
          </div>

          {/* Method Filter */}
          <div className="relative">
            <select
              value={filters.paymentMethodId}
              onChange={(e) => handleFilterChange('paymentMethodId', e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-sm cursor-pointer focus:border-blue-500 focus:outline-none"
            >
              {filterOptions.methodOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
          </div>

          {/* Date Range Filter */}
          <div className="relative">
            <select
              value={filters.dateRange}
              onChange={(e) => handleFilterChange('dateRange', e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-sm cursor-pointer focus:border-blue-500 focus:outline-none"
            >
              {filterOptions.dateRangeOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-stone-50 dark:bg-stone-800/50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                <button className="flex items-center gap-1 hover:text-stone-700 dark:hover:text-stone-200">
                  Date
                  <ArrowDownUp className="w-3 h-3" />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                Method
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
            {transactions.map((txn) => {
              const statusConfig = STATUS_CONFIG[txn.status];
              const StatusIcon = statusConfig.icon;

              return (
                <tr
                  key={txn.id}
                  onClick={() => onTransactionSelect(txn.id)}
                  className="hover:bg-stone-50 dark:hover:bg-stone-800/50 cursor-pointer transition-colors"
                >
                  {/* Date */}
                  <td className="px-4 py-4">
                    <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
                      {formatDate(txn.initiatedAt)}
                    </div>
                    <button
                      onClick={(e) => handleCopyId(txn.id, e)}
                      className="flex items-center gap-1 text-xs text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 mt-0.5"
                    >
                      <Copy className="w-3 h-3" />
                      {copiedId === txn.id ? 'Copied!' : txn.id.slice(0, 8)}
                    </button>
                  </td>

                  {/* Customer */}
                  <td className="px-4 py-4">
                    <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
                      {txn.customerName}
                    </div>
                    <div className="text-xs text-stone-500 dark:text-stone-400 truncate max-w-[200px]">
                      {txn.description}
                    </div>
                  </td>

                  {/* Method */}
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">
                        {METHOD_ICONS[txn.paymentMethodId] || '💰'}
                      </span>
                      <span className="text-sm text-stone-700 dark:text-stone-300">
                        {txn.paymentMethodName}
                      </span>
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="px-4 py-4 text-right">
                    <div className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                      {formatCurrency(txn.amount, txn.currency)}
                    </div>
                    {txn.status === 'completed' && (
                      <div className="text-xs text-stone-500 dark:text-stone-400">
                        Net: {formatCurrency(txn.netAmount, txn.currency)}
                      </div>
                    )}
                  </td>

                  {/* Status */}
                  <td className="px-4 py-4">
                    <div className="flex justify-center">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusConfig.color}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {statusConfig.label}
                      </span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-4 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenDropdown(openDropdown === txn.id ? null : txn.id);
                        }}
                        className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                      >
                        <MoreHorizontal className="w-4 h-4 text-stone-500" />
                      </button>
                      
                      {openDropdown === txn.id && (
                        <div className="absolute right-0 top-full mt-1 w-40 bg-white dark:bg-stone-800 rounded-lg shadow-lg border border-stone-200 dark:border-stone-700 py-1 z-20">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onTransactionSelect(txn.id);
                              setOpenDropdown(null);
                            }}
                            className="w-full px-4 py-2 text-left text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700 flex items-center gap-2"
                          >
                            <ExternalLink className="w-4 h-4" />
                            View Details
                          </button>
                          {txn.status === 'completed' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onRefund(txn.id);
                                setOpenDropdown(null);
                              }}
                              className="w-full px-4 py-2 text-left text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700 flex items-center gap-2"
                            >
                              <RotateCcw className="w-4 h-4" />
                              Refund
                            </button>
                          )}
                          <button
                            onClick={(e) => handleCopyId(txn.id, e)}
                            className="w-full px-4 py-2 text-left text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700 flex items-center gap-2"
                          >
                            <Copy className="w-4 h-4" />
                            Copy ID
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-4 py-3 border-t border-stone-200 dark:border-stone-700 flex items-center justify-between">
        <div className="text-sm text-stone-500 dark:text-stone-400">
          Page {currentPage} of {totalPages}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 rounded-lg border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
