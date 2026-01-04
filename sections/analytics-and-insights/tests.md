# Analytics & Insights — Test Instructions

Write tests to verify the Analytics dashboard works correctly.

---

## User Flow Tests

### Test: Dashboard KPIs Display
**Given** user has transaction history  
**When** they visit Analytics  
**Then** KPI cards show:
- Total revenue with change percentage
- Transaction count with change
- Success rate with trend arrow
- Average transaction with comparison

### Test: Period Selection
**Given** user is viewing analytics  
**When** they select "Last 7 Days"  
**Then** all metrics and charts update to 7-day data

### Test: Recommendation Action
**Given** a recommendation to "Add PayPal"  
**When** user clicks action button  
**Then** navigate to PayPal setup

---

## Component Tests

### Test: KPICards Render
**Given** KPI data  
**Then** each card shows:
- Metric value (formatted)
- Change percentage
- Up/down arrow with color

### Test: Revenue Chart Renders
**Given** 30 days of revenue data  
**Then** chart displays:
- Line graph with data points
- X-axis with dates
- Y-axis with amounts
- Hover tooltip with details

### Test: Period Selector
**Then** options include:
- Today
- Last 7 Days
- Last 30 Days
- Last 90 Days
- Custom Range

### Test: Method Performance Table
**Given** 3 payment methods  
**Then** table shows:
- Method name with icon
- Transaction count
- Revenue
- Success rate
- Fees
- Sortable columns

### Test: Recommendation Cards
**Given** recommendations  
**Then** each card shows:
- Priority badge
- Title and description
- Impact estimate
- Action button
- Dismiss option

---

## Edge Cases

### Test: No Data State
**Given** no transactions yet  
**Then** show empty state with:
- "Start accepting payments"
- Link to setup

### Test: Single Method
**Given** only one payment method  
**Then** method performance shows:
- Single method stats
- No comparison needed
- Suggestion to add more methods

### Test: Dismiss Recommendation
**When** user dismisses a recommendation  
**Then** card animates out and doesn't reappear

---

## Chart Tests

### Test: Chart Responsiveness
**Given** different viewport sizes  
**Then** chart resizes appropriately

### Test: Tooltip on Hover
**When** hovering over chart data point  
**Then** tooltip shows:
- Date
- Revenue amount
- Transaction count

### Test: Compare to Previous Period
**Given** compare toggle is on  
**Then** chart shows:
- Current period line
- Previous period line (different color)
- Legend identifying both

---

## Accessibility Tests

### Test: Chart Alternatives
- Data table available for chart data
- Screen reader can access values

### Test: Color Independence
- Trends use arrows not just color
- Charts have patterns or labels

---

## Sample Test Data

```tsx
import sampleData from './sample-data.json';
const { kpis, revenueTrend, methodPerformance, recommendations } = sampleData;
```
