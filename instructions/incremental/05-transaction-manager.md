# Milestone 5: Transaction Manager

Build the unified transaction hub for monitoring and managing payments.

## Objectives

- [ ] Create transaction dashboard with summary cards
- [ ] Build filterable, sortable transaction table
- [ ] Implement transaction detail view
- [ ] Add dispute handling functionality
- [ ] Show payment method health status
- [ ] Write tests for transaction flows

## User Flows

1. **View Dashboard**: Land on hub → See summary → Browse transactions
2. **Search & Filter**: Apply filters → Narrow results → Find transaction
3. **View Details**: Click transaction → See full info → Take action
4. **Handle Dispute**: View disputed transaction → Upload evidence → Track resolution
5. **Monitor Health**: Check method status → See success rates → Reconnect if needed

## Components to Build

### 1. SummaryCards

KPI cards at the top of the dashboard.

**Cards:**
- Today's Volume (amount + count)
- Pending Transactions (count)
- Completed Transactions (count)
- Failed Transactions (count)
- Optional: Comparison to yesterday

### 2. TransactionTable

Filterable, sortable, paginated transaction list.

**Columns:**
- Date/Time
- Customer (name, email)
- Amount (gross, with net in tooltip)
- Payment Method (icon + name)
- Status (badge)
- Actions (view, copy ID)

**Features:**
- Status filter tabs (All, Pending, Completed, Failed, Disputed)
- Date range picker
- Search by customer name/email
- Amount range filter
- Payment method filter
- Sort by any column
- Pagination

### 3. TransactionDetail

Slide-over panel or modal with full transaction info.

**Sections:**
- Header: Amount, status, customer name
- Timeline: Status changes with timestamps
- Details Grid: Method, external ID, fees, net amount
- Customer Section: Name, email, previous transactions
- Metadata: Custom fields, invoice number
- Actions: Refund button, dispute actions

### 4. DisputeHandler

Dispute management panel.

**Elements:**
- Dispute status indicator
- Reason from processor
- Evidence deadline countdown
- File upload zone
- Internal notes
- Resolution tracking

### 5. MethodHealth

Payment method connection status.

**Each method card shows:**
- Method name and icon
- Status indicator (green/yellow/red)
- Last 24h success rate
- Last transaction time
- Quick actions: View settings, Reconnect

## Sample Data

Use the provided sample data from `sections/transaction-manager/sample-data.json`:

- `summary` — Dashboard KPIs
- `transactions` — Transaction list
- `methodHealth` — Status per payment method

## TypeScript Types

Import types from `sections/transaction-manager/types.ts`:

```tsx
import type { 
  Transaction,
  TransactionStatus,
  TransactionSummary,
  TransactionFilters,
  Dispute 
} from './types';
```

## Implementation Notes

### Filter State

```tsx
const [filters, setFilters] = useState<TransactionFilters>({
  status: 'all',
  paymentMethodId: 'all',
  dateRange: { start: '', end: '', label: 'Last 30 days' },
  searchQuery: '',
});
```

### Status Colors

| Status | Badge Color |
|--------|-------------|
| Pending | `bg-amber-100 text-amber-800` |
| Completed | `bg-emerald-100 text-emerald-800` |
| Failed | `bg-red-100 text-red-800` |
| Disputed | `bg-purple-100 text-purple-800` |
| Refunded | `bg-blue-100 text-blue-800` |

### Real-Time Updates

Consider implementing:
- Polling for new transactions
- WebSocket connection for live updates
- Toast notifications for status changes

### Pagination

```tsx
const [pagination, setPagination] = useState({
  page: 1,
  pageSize: 25,
  totalItems: 0,
});

const paginatedTransactions = transactions.slice(
  (pagination.page - 1) * pagination.pageSize,
  pagination.page * pagination.pageSize
);
```

## Tests to Write

See `sections/transaction-manager/tests.md` for detailed test specifications.

**Key test scenarios:**
1. Dashboard shows correct summary metrics
2. Filters narrow transaction list correctly
3. Search finds transactions by customer
4. Pagination works correctly
5. Transaction detail shows all info
6. Dispute evidence upload works
7. Method health indicators are accurate
8. Empty state for no transactions

## Verification

- [ ] Summary cards show correct totals
- [ ] Table displays transactions correctly
- [ ] All filters work as expected
- [ ] Search finds matching transactions
- [ ] Detail panel shows complete info
- [ ] Dispute panel allows evidence upload
- [ ] Health cards show correct status
- [ ] Tests pass

## Next Milestone

→ [06-analytics-and-insights.md](./06-analytics-and-insights.md) — Build the analytics dashboard
