# Transaction Manager — Test Instructions

Write tests to verify the Transaction Manager works correctly.

---

## User Flow Tests

### Test: Dashboard Summary
**Given** user has transactions in the system  
**When** they visit Transaction Manager  
**Then** summary cards show correct:
- Today's total volume
- Pending transaction count
- Completed transaction count
- Failed transaction count

### Test: Filter by Status
**Given** user views transaction list  
**When** they select "Completed" filter  
**Then** only completed transactions display

### Test: Search by Customer
**Given** transactions exist for "John Doe"  
**When** user searches "John"  
**Then** transactions with "John" in customer name appear

### Test: Transaction Detail View
**Given** user clicks on a transaction  
**Then** detail panel shows:
- Transaction amount and status
- Customer name and email
- Payment method used
- Fee breakdown
- Timeline of status changes
- Action buttons

---

## Component Tests

### Test: SummaryCards Render
**Given** summary data  
**Then** display 4 cards with values and formatting

### Test: TransactionTable Columns
**Then** table shows columns:
- Date/time
- Customer
- Amount
- Method (with icon)
- Status (with badge)
- Actions

### Test: Table Sorting
**When** user clicks column header  
**Then** table sorts by that column (toggle asc/desc)

### Test: Pagination
**Given** 100 transactions, 25 per page  
**Then** show 4 pages and navigate between them

### Test: Status Badge Colors
- Pending → amber badge
- Completed → emerald badge
- Failed → red badge
- Disputed → purple badge
- Refunded → blue badge

---

## Edge Cases

### Test: Empty State
**Given** no transactions exist  
**Then** show empty state with:
- Illustration
- "No transactions yet"
- Prompt to complete setup

### Test: No Filter Results
**Given** filters return no matches  
**Then** show "No transactions match your filters"

### Test: High Volume
**Given** 10,000+ transactions  
**Then** pagination and search remain performant

---

## Dispute Tests

### Test: Dispute Panel Opens
**Given** a disputed transaction  
**When** user views detail  
**Then** dispute section shows:
- Dispute reason
- Evidence deadline
- Upload button
- Current status

### Test: Evidence Upload
**Given** dispute panel is open  
**When** user uploads a file  
**Then** file appears in evidence list

---

## Accessibility Tests

### Test: Table Keyboard Navigation
- Tab to navigate rows
- Enter to open detail
- Escape to close detail

### Test: Screen Reader
- Table has proper headers
- Status badges have text alternatives
- Filters announced

---

## Sample Test Data

```tsx
import sampleData from './sample-data.json';
const { summary, transactions, methodHealth } = sampleData;
```
