# Transaction Manager

The unified transaction hub for monitoring and managing all payment activity.

## Overview

Once payment methods are set up, the Transaction Manager monitors all incoming transactions across methods, provides a unified view of payment activity, and gives users control over their payment flow.

## User Flows

### 1. View Dashboard
- See summary metrics (volume, pending, completed, failed)
- Browse recent transactions
- Quick filter by status

### 2. Search & Filter
- Date range selection
- Payment method filter
- Status filter
- Amount range
- Customer search

### 3. View Transaction Details
- Click any transaction
- See full record with timeline
- View customer info
- Access actions (refund, etc.)

### 4. Handle Dispute
- View disputed transaction
- Upload evidence
- Track resolution

### 5. Monitor Health
- Check method connection status
- View success rates
- Reconnect if needed

## Components

### SummaryCards
KPI cards showing today's volume, pending, completed, failed counts.

### TransactionTable
Filterable, sortable, paginated transaction list.

### TransactionDetail
Slide-over panel with full transaction info and actions.

### MethodHealth
Status cards for each connected payment method.

## Props

```tsx
// SummaryCards
interface SummaryCardsProps {
  summary: TransactionSummary;
}

// TransactionTable
interface TransactionTableProps {
  transactions: Transaction[];
  filters: TransactionFilters;
  onFilterChange: (filters: TransactionFilters) => void;
  onRowClick: (transactionId: string) => void;
  pagination: PaginationState;
  onPageChange: (page: number) => void;
}

// TransactionDetail
interface TransactionDetailProps {
  transaction: Transaction;
  onClose: () => void;
  onRefund: (transactionId: string) => void;
}
```

## Status Colors

| Status | Color |
|--------|-------|
| Pending | `amber` |
| Completed | `emerald` |
| Failed | `red` |
| Disputed | `purple` |
| Refunded | `blue` |
