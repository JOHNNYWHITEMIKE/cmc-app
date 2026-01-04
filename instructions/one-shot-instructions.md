# CMC — Complete Implementation Instructions

This document combines all milestones into a single implementation guide.

---

## Table of Contents

1. [Foundation](#milestone-1-foundation)
2. [Application Shell](#milestone-2-application-shell)
3. [Payment Method Advisor](#milestone-3-payment-method-advisor)
4. [Setup Wizard](#milestone-4-setup-wizard)
5. [Transaction Manager](#milestone-5-transaction-manager)
6. [Analytics & Insights](#milestone-6-analytics--insights)
7. [Compliance & Settings](#milestone-7-compliance--settings)

---

## Milestone 1: Foundation

### Objectives
- Initialize React + TypeScript + Tailwind CSS v4 project
- Set up routing
- Import design tokens (fonts, colors)
- Enable dark mode support

### Setup

```bash
# Create project (Vite example)
npm create vite@latest cmc -- --template react-ts
cd cmc
npm install tailwindcss @tailwindcss/vite
```

Add Google Fonts to `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;600&display=swap" rel="stylesheet">
```

### Routes

```tsx
const routes = [
  { path: '/', redirect: '/advisor' },
  { path: '/advisor', element: <PaymentMethodAdvisor /> },
  { path: '/setup', element: <SetupWizard /> },
  { path: '/setup/:methodId', element: <SetupWizard /> },
  { path: '/transactions', element: <TransactionManager /> },
  { path: '/analytics', element: <AnalyticsInsights /> },
  { path: '/settings', element: <ComplianceSettings /> },
];
```

---

## Milestone 2: Application Shell

### Architecture
```
┌─────────────────────────────────────────────┐
│ Header (logo, search, user menu)            │
├──────────┬──────────────────────────────────┤
│  Sidebar │         Main Content             │
├──────────┴──────────────────────────────────┤
│ Footer                                      │
└─────────────────────────────────────────────┘
```

### Components

**Header**: Logo, search bar (desktop), notification bell, user menu dropdown

**Sidebar Navigation**:
1. Payment Method Advisor (Lightbulb icon)
2. Setup Wizard (Settings icon)
3. Transaction Manager (Receipt icon)
4. Analytics & Insights (BarChart icon)
5. Compliance & Settings (Shield icon)

**Footer**: Help, docs, status

### Responsive
- Mobile: Hamburger menu, collapsed sidebar
- Tablet: Icon-only sidebar
- Desktop: Full sidebar with labels

---

## Milestone 3: Payment Method Advisor

### Components to Build

1. **WelcomeScreen** — First-time user landing
2. **Questionnaire** — Multi-step form (6 steps)
3. **RecommendationsList** — Ranked payment methods
4. **MethodDetail** — Full method information

### Questionnaire Steps
1. Business Type (radio)
2. Customer Description (textarea)
3. Monthly Volume (number/slider)
4. Average Transaction Size (currency)
5. Why Exploring Alternatives (checkboxes)
6. Customer Regions (multi-select)

### Features
- Progress bar showing current step
- Validation before proceeding
- AI-powered recommendations after completion
- "Start Setup" navigates to Setup Wizard

---

## Milestone 4: Setup Wizard

### Components to Build

1. **SetupDashboard** — All workflows overview
2. **SetupOverview** — Pre-start requirements
3. **SetupStep** — Generic step component
4. **SetupComplete** — Success celebration

### Step Types
- Info Collection: Forms for credentials
- External Action: OAuth flows
- Verification: Waiting for KYC/email
- Configuration: Settings and preferences
- Test: Verify connection

### Features
- Resume from where left off
- Save & Exit option
- Real-time validation
- Error handling with retry

---

## Milestone 5: Transaction Manager

### Components to Build

1. **SummaryCards** — KPIs (volume, pending, completed, failed)
2. **TransactionTable** — Filterable, sortable list
3. **TransactionDetail** — Full transaction info
4. **DisputeHandler** — Evidence upload, status
5. **MethodHealth** — Connection status per method

### Table Features
- Status filter tabs
- Date range picker
- Search by customer
- Amount range filter
- Payment method filter
- Pagination

### Status Colors
- Pending: Amber
- Completed: Emerald
- Failed: Red
- Disputed: Purple
- Refunded: Blue

---

## Milestone 6: Analytics & Insights

### Components to Build

1. **KPICards** — Revenue, count, success rate, avg transaction
2. **RevenueChart** — Daily trend with period selector
3. **MethodPerformance** — Comparison table/chart
4. **CustomerInsights** — Preferences, segments, regions
5. **RecommendationsPanel** — AI suggestions

### Features
- Time period selector (7d, 30d, 90d)
- Compare to previous period
- Interactive charts
- Dismiss/action recommendations

---

## Milestone 7: Compliance & Settings

### Components to Build

1. **ComplianceDashboard** — Status overview, action items
2. **SecuritySettingsPanel** — 2FA, sessions, API keys
3. **TeamManagement** — Members, invites, roles
4. **WebhookConfig** — Endpoints, testing, logs
5. **NotificationSettingsPanel** — Channel preferences

### Roles
- Admin: Full access
- Finance: Transactions + analytics
- Viewer: Read-only

---

## Implementation Checklist

### Foundation
- [ ] Project initialized
- [ ] Tailwind v4 configured
- [ ] Fonts loading
- [ ] Routes set up
- [ ] Dark mode working

### Shell
- [ ] Header renders
- [ ] Sidebar navigation works
- [ ] Mobile menu works
- [ ] Active section highlighted

### Payment Method Advisor
- [ ] Welcome screen
- [ ] Questionnaire (6 steps)
- [ ] Recommendations display
- [ ] Method details
- [ ] Tests pass

### Setup Wizard
- [ ] Dashboard with workflows
- [ ] Step progression
- [ ] All step types work
- [ ] Completion screen
- [ ] Tests pass

### Transaction Manager
- [ ] Summary cards
- [ ] Transaction table
- [ ] Filters work
- [ ] Detail panel
- [ ] Tests pass

### Analytics & Insights
- [ ] KPI cards
- [ ] Revenue chart
- [ ] Method performance
- [ ] Recommendations
- [ ] Tests pass

### Compliance & Settings
- [ ] Compliance dashboard
- [ ] Security settings
- [ ] Team management
- [ ] Webhooks
- [ ] Notifications
- [ ] Tests pass

---

## Design System Quick Reference

### Colors (Tailwind)
- **Primary**: `blue-*` (buttons, links, active)
- **Success**: `emerald-*` (completed, positive)
- **Neutral**: `stone-*` (text, backgrounds)
- **Warning**: `amber-*` (pending, alerts)
- **Error**: `red-*` (failed, destructive)

### Typography
- Headings: Inter 600-800
- Body: Inter 400-500
- Mono: IBM Plex Mono 400-600

### Components Use Props
All exported components accept data and callbacks as props:
```tsx
<TransactionTable
  transactions={data}
  filters={filters}
  onFilterChange={setFilters}
  onRowClick={(id) => openDetail(id)}
/>
```

---

## Testing Approach

Each section includes `tests.md` with specifications for:
- User flow tests (success paths)
- Validation tests (error handling)
- Empty state tests
- Component interaction tests

Adapt to your test framework (Jest, Vitest, Playwright, etc.).
