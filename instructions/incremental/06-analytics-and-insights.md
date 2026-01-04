# Milestone 6: Analytics & Insights

Build the business intelligence dashboard with KPIs, charts, and AI recommendations.

## Objectives

- [ ] Create KPI cards with trend indicators
- [ ] Build revenue trend chart
- [ ] Show payment method performance comparison
- [ ] Display customer insights
- [ ] Implement AI recommendation cards
- [ ] Write tests for analytics views

## User Flows

1. **View Dashboard**: Land on analytics → See KPIs → Explore charts
2. **Analyze Methods**: Compare performance → Identify best performers
3. **Explore Trends**: Adjust time period → Compare to previous
4. **Act on Recommendations**: View suggestions → Take action

## Components to Build

### 1. KPICards

Row of key performance indicators.

**Cards:**
- Total Revenue (with % change)
- Transaction Count (with % change)
- Success Rate (with trend)
- Average Transaction (with comparison)
- Active Methods Count

**Features:**
- Green/red arrows for up/down
- Sparkline charts (optional)
- Click for detailed breakdown

### 2. RevenueChart

Interactive revenue trend visualization.

**Elements:**
- Line/area chart showing daily revenue
- Time period selector (7d, 30d, 90d, custom)
- Comparison toggle (vs previous period)
- Hover tooltips with details
- Peak day highlight

### 3. MethodPerformance

Payment method comparison view.

**Display options:**
- Bar chart by revenue
- Table with all metrics

**Metrics per method:**
- Transaction count
- Total revenue
- Success rate
- Average transaction size
- Total fees
- Net revenue
- Customer count

### 4. CustomerInsights

Customer behavior analysis.

**Elements:**
- Pie chart: Payment method preferences
- Segments: New vs returning customers
- Top regions table
- High-value customer stats

### 5. RecommendationsPanel

AI-powered optimization suggestions.

**Each card shows:**
- Priority badge (High, Medium, Low)
- Recommendation title
- Description and reasoning
- Impact estimate
- Action button
- Dismiss option

**Recommendation types:**
- Add new payment method
- Optimize existing method
- Capitalize on opportunity
- Address issue/alert

## Sample Data

Use the provided sample data from `sections/analytics-and-insights/sample-data.json`:

- `kpis` — Dashboard KPI values
- `revenueTrend` — Daily revenue data
- `methodPerformance` — Per-method metrics
- `customerInsights` — Customer analysis
- `recommendations` — AI suggestions

## TypeScript Types

Import types from `sections/analytics-and-insights/types.ts`:

```tsx
import type { 
  DashboardKPIs,
  RevenueTrend,
  MethodPerformanceData,
  CustomerInsightsData,
  AIRecommendation 
} from './types';
```

## Implementation Notes

### Chart Library

Recommended: Recharts or Chart.js

```tsx
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

<ResponsiveContainer width="100%" height={300}>
  <LineChart data={revenueTrend.data}>
    <XAxis dataKey="date" />
    <YAxis />
    <Tooltip />
    <Line type="monotone" dataKey="revenue" stroke="#3b82f6" />
  </LineChart>
</ResponsiveContainer>
```

### Time Period State

```tsx
const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>('30days');
const [compareEnabled, setCompareEnabled] = useState(false);
```

### KPI Formatting

```tsx
const formatChange = (change: number) => {
  const prefix = change > 0 ? '+' : '';
  return `${prefix}${change.toFixed(1)}%`;
};

const getChangeColor = (direction: 'up' | 'down' | 'flat') => {
  if (direction === 'up') return 'text-emerald-600';
  if (direction === 'down') return 'text-red-600';
  return 'text-stone-500';
};
```

### Recommendation Actions

```tsx
const handleRecommendationAction = (rec: AIRecommendation) => {
  if (rec.actionUrl) {
    navigate(rec.actionUrl);
  }
};

const handleDismiss = (id: string) => {
  setRecommendations(prev => prev.filter(r => r.id !== id));
  // Optionally save dismissal to prevent re-showing
};
```

## Tests to Write

See `sections/analytics-and-insights/tests.md` for detailed test specifications.

**Key test scenarios:**
1. KPI cards show correct values and changes
2. Revenue chart renders with data
3. Time period selector updates chart
4. Method performance table sorts correctly
5. Customer insights display correctly
6. Recommendations can be actioned/dismissed
7. Empty states for no data

## Verification

- [ ] KPIs display with correct formatting
- [ ] Revenue chart renders and is interactive
- [ ] Period selector updates all data
- [ ] Method comparison is accurate
- [ ] Customer insights are meaningful
- [ ] Recommendations are actionable
- [ ] Tests pass

## Next Milestone

→ [07-compliance-and-settings.md](./07-compliance-and-settings.md) — Build the configuration center
