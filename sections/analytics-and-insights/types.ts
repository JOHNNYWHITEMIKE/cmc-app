/**
 * Analytics & Insights Section Types
 * 
 * TypeScript interfaces for the analytics dashboard.
 */

// ============================================================
// Time Period Types
// ============================================================

export type TimePeriod = 'today' | '7days' | '30days' | '90days' | 'custom';

export interface DateRange {
  start: string;
  end: string;
}

export interface TimeSelection {
  period: TimePeriod;
  customRange?: DateRange;
  compareEnabled: boolean;
}

// ============================================================
// KPI Types
// ============================================================

export interface KPIMetric {
  value: number;
  previousValue?: number;
  change?: number; // percentage change
  changeDirection?: 'up' | 'down' | 'flat';
  format: 'currency' | 'number' | 'percentage';
}

export interface DashboardKPIs {
  totalRevenue: KPIMetric;
  transactionCount: KPIMetric;
  successRate: KPIMetric;
  averageTransaction: KPIMetric;
  activeMethodsCount: number;
}

// ============================================================
// Chart Data Types
// ============================================================

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  transactionCount: number;
  previousRevenue?: number;
}

export interface RevenueTrend {
  data: RevenueDataPoint[];
  period: TimePeriod;
  totalRevenue: number;
  peakDay: {
    date: string;
    revenue: number;
  };
  averageDaily: number;
}

// ============================================================
// Payment Method Performance Types
// ============================================================

export interface MethodPerformanceData {
  paymentMethodId: string;
  paymentMethodName: string;
  transactionCount: number;
  revenue: number;
  successRate: number;
  failureRate: number;
  averageTransactionSize: number;
  totalFees: number;
  netRevenue: number;
  customerCount: number;
}

export interface MethodComparison {
  methods: MethodPerformanceData[];
  topPerformer: {
    byRevenue: string;
    bySuccessRate: string;
    byVolume: string;
  };
}

// ============================================================
// Customer Insight Types
// ============================================================

export interface PaymentPreference {
  paymentMethodId: string;
  paymentMethodName: string;
  percentage: number;
  customerCount: number;
}

export interface CustomerSegment {
  name: string;
  count: number;
  percentage: number;
  averageTransactionSize: number;
  preferredMethod: string;
}

export interface CustomerInsights {
  paymentPreferences: PaymentPreference[];
  segments: {
    newCustomers: CustomerSegment;
    returningCustomers: CustomerSegment;
    highValue: CustomerSegment;
  };
  topRegions: {
    region: string;
    transactionCount: number;
    revenue: number;
  }[];
}

// ============================================================
// AI Recommendation Types
// ============================================================

export type RecommendationPriority = 'high' | 'medium' | 'low';
export type RecommendationType = 'add-method' | 'optimize' | 'alert' | 'opportunity';

export interface AIRecommendation {
  id: string;
  type: RecommendationType;
  priority: RecommendationPriority;
  title: string;
  description: string;
  impact: string;
  reasoning: string;
  actionLabel?: string;
  actionUrl?: string;
  dismissable: boolean;
  createdAt: string;
}

// ============================================================
// Report Types
// ============================================================

export type ReportFormat = 'pdf' | 'csv';

export interface ReportConfig {
  title: string;
  dateRange: DateRange;
  includeKPIs: boolean;
  includeRevenueTrend: boolean;
  includeMethodPerformance: boolean;
  includeCustomerInsights: boolean;
  format: ReportFormat;
  emailTo?: string[];
}

// ============================================================
// Component Props Types
// ============================================================

export interface AnalyticsDashboardProps {
  kpis: DashboardKPIs;
  revenueTrend: RevenueTrend;
  methodPerformance: MethodComparison;
  customerInsights: CustomerInsights;
  recommendations: AIRecommendation[];
  timeSelection: TimeSelection;
  onTimeSelectionChange: (selection: TimeSelection) => void;
  onExport: (config: ReportConfig) => void;
}

export interface RevenueChartProps {
  data: RevenueDataPoint[];
  showComparison: boolean;
  height?: number;
  onDateClick?: (date: string) => void;
}

export interface MethodPerformanceProps {
  methods: MethodPerformanceData[];
  sortBy: keyof MethodPerformanceData;
  sortDirection: 'asc' | 'desc';
  onSortChange: (field: keyof MethodPerformanceData) => void;
  onMethodClick: (methodId: string) => void;
}

export interface CustomerInsightsProps {
  insights: CustomerInsights;
  onSegmentClick: (segmentName: string) => void;
}

export interface RecommendationsPanelProps {
  recommendations: AIRecommendation[];
  onDismiss: (id: string) => void;
  onAction: (id: string) => void;
  onLearnMore: (id: string) => void;
}
