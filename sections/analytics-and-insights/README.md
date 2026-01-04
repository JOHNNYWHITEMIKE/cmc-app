# Analytics & Insights

The business intelligence dashboard showing payment performance and AI recommendations.

## Overview

Users get visibility into what payment methods work best for their customers, which methods have the highest success rates, and patterns that help optimize cash flow and conversion.

## User Flows

### 1. View Dashboard
- See KPIs at a glance
- Explore revenue trends
- Compare payment methods

### 2. Analyze Performance
- Compare methods by revenue
- View success rates
- Identify top performers

### 3. View Recommendations
- See AI-powered suggestions
- Take action or dismiss
- Learn optimization strategies

## Components

### KPICards
Row of key metrics with trend indicators:
- Total Revenue
- Transaction Count
- Success Rate
- Average Transaction

### RevenueChart
Interactive line chart showing daily revenue over selected period.

### MethodPerformance
Table/chart comparing payment method performance.

### CustomerInsights
Analysis of customer payment preferences and segments.

### RecommendationsPanel
AI-powered optimization suggestions with actions.

## Props

```tsx
// KPICards
interface KPICardsProps {
  kpis: AnalyticsKPIs;
}

// RevenueChart
interface RevenueChartProps {
  trend: RevenueTrend;
  selectedPeriod: TimePeriod;
  onPeriodChange: (period: TimePeriod) => void;
}

// MethodPerformance
interface MethodPerformanceProps {
  data: MethodPerformanceData[];
  onMethodClick: (methodId: string) => void;
}

// RecommendationsPanel
interface RecommendationsPanelProps {
  recommendations: AIRecommendation[];
  onDismiss: (id: string) => void;
  onAction: (recommendation: AIRecommendation) => void;
}
```

## Chart Library

Recommended: Recharts

```tsx
import { LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
```
