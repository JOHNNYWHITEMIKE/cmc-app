/**
 * Transaction Manager Section Types
 * 
 * TypeScript interfaces for the transaction management system.
 */

// ============================================================
// Core Transaction Types
// ============================================================

export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'disputed' | 'refunded';

export interface Transaction {
  id: string;
  userId: string;
  paymentMethodId: string;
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

export interface TransactionWithMethod extends Transaction {
  paymentMethodName: string;
  paymentMethodIcon?: string;
}

// ============================================================
// Dashboard & Summary Types
// ============================================================

export interface TransactionSummary {
  todayVolume: number;
  todayCount: number;
  pendingCount: number;
  pendingVolume: number;
  completedCount: number;
  completedVolume: number;
  failedCount: number;
  disputedCount: number;
  comparedToYesterday: {
    volumeChange: number; // percentage
    countChange: number; // percentage
  };
}

export interface DateRange {
  start: string;
  end: string;
  label: string;
}

export interface TransactionFilters {
  status?: TransactionStatus | 'all';
  paymentMethodId?: string | 'all';
  dateRange?: DateRange;
  amountMin?: number;
  amountMax?: number;
  searchQuery?: string;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

// ============================================================
// Dispute Types
// ============================================================

export type DisputeStatus = 'opened' | 'evidence_requested' | 'under_review' | 'won' | 'lost';

export interface Dispute {
  id: string;
  transactionId: string;
  status: DisputeStatus;
  reason: string;
  amount: number;
  evidenceDeadline: string;
  submittedEvidence?: Evidence[];
  notes?: DisputeNote[];
  openedAt: string;
  resolvedAt?: string;
  resolution?: 'won' | 'lost';
}

export interface Evidence {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: string;
  category: 'receipt' | 'communication' | 'delivery_proof' | 'contract' | 'other';
}

export interface DisputeNote {
  id: string;
  content: string;
  createdAt: string;
  createdBy: string;
}

// ============================================================
// Refund Types
// ============================================================

export type RefundType = 'full' | 'partial';
export type RefundStatus = 'pending' | 'completed' | 'failed';

export interface Refund {
  id: string;
  transactionId: string;
  type: RefundType;
  amount: number;
  reason: string;
  status: RefundStatus;
  initiatedAt: string;
  completedAt?: string;
  failureReason?: string;
}

export interface RefundRequest {
  transactionId: string;
  type: RefundType;
  amount?: number; // Required for partial refunds
  reason: string;
}

// ============================================================
// Payment Method Health Types
// ============================================================

export type HealthStatus = 'healthy' | 'degraded' | 'disconnected';

export interface PaymentMethodHealth {
  paymentMethodId: string;
  paymentMethodName: string;
  status: HealthStatus;
  lastTransactionAt?: string;
  last24hSuccessRate: number; // 0-100
  last24hTransactionCount: number;
  last24hFailureCount: number;
  errorMessage?: string;
  lastCheckedAt: string;
}

// ============================================================
// Export Types
// ============================================================

export type ExportFormat = 'csv' | 'pdf' | 'json';

export interface ExportRequest {
  filters: TransactionFilters;
  format: ExportFormat;
  includeColumns: string[];
  emailTo?: string;
}

export interface ExportResult {
  id: string;
  status: 'processing' | 'ready' | 'failed';
  format: ExportFormat;
  downloadUrl?: string;
  expiresAt?: string;
  createdAt: string;
}

// ============================================================
// Timeline Types
// ============================================================

export interface TimelineEvent {
  id: string;
  type: 'status_change' | 'refund' | 'dispute_opened' | 'dispute_resolved' | 'note_added';
  description: string;
  timestamp: string;
  metadata?: Record<string, string>;
}

// ============================================================
// Component Props Types
// ============================================================

export interface TransactionDashboardProps {
  summary: TransactionSummary;
  recentTransactions: TransactionWithMethod[];
  onFilterChange: (filters: TransactionFilters) => void;
  onTransactionSelect: (transactionId: string) => void;
  onRefresh: () => void;
}

export interface TransactionTableProps {
  transactions: TransactionWithMethod[];
  pagination: PaginationState;
  filters: TransactionFilters;
  isLoading?: boolean;
  onFilterChange: (filters: TransactionFilters) => void;
  onPageChange: (page: number) => void;
  onTransactionSelect: (transactionId: string) => void;
  onRefund: (transactionId: string) => void;
}

export interface TransactionDetailProps {
  transaction: TransactionWithMethod;
  timeline: TimelineEvent[];
  dispute?: Dispute;
  onRefund: () => void;
  onDispute: () => void;
  onClose: () => void;
}

export interface DisputeHandlerProps {
  dispute: Dispute;
  transaction: Transaction;
  onUploadEvidence: (file: File, category: Evidence['category']) => void;
  onAddNote: (content: string) => void;
  onSubmitEvidence: () => void;
  onAcceptDispute: () => void;
}

export interface MethodHealthProps {
  methods: PaymentMethodHealth[];
  onReconnect: (methodId: string) => void;
  onViewSettings: (methodId: string) => void;
}

export interface ExportDialogProps {
  isOpen: boolean;
  filters: TransactionFilters;
  onExport: (request: ExportRequest) => void;
  onClose: () => void;
}
