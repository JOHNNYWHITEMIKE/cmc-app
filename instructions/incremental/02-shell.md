# Milestone 2: Application Shell

Build the persistent navigation and layout that wraps all sections.

## Objectives

- [ ] Create header with logo, search, and user menu
- [ ] Create sidebar navigation with all sections
- [ ] Implement responsive behavior (mobile/tablet/desktop)
- [ ] Add footer with help links
- [ ] Wire up navigation between sections

## Shell Architecture

```
┌─────────────────────────────────────────────┐
│ Header (logo, search, user menu)            │
├──────────┬──────────────────────────────────┤
│          │                                  │
│  Sidebar │                                  │
│   Nav    │         Main Content Area        │
│          │                                  │
│          │                                  │
├──────────┴──────────────────────────────────┤
│ Footer (help, docs, status)                 │
└─────────────────────────────────────────────┘
```

## Components to Build

### 1. AppShell

The main wrapper component that renders header, sidebar, content, and footer.

**Props:**
```tsx
interface AppShellProps {
  children: React.ReactNode;
  currentSection?: string;
  onNavigate?: (section: string) => void;
  user?: { name: string; email: string };
}
```

### 2. Header

Height: 64px (mobile) / 72px (desktop)

Elements:
- Logo/brand ("CMC") — links to home
- Mobile menu toggle (hamburger, visible < 640px)
- Search bar (visible > 640px) with `Cmd+K` shortcut
- Notification bell with unread badge
- User menu dropdown (avatar, settings, sign out)

### 3. Sidebar

Width: 240px (desktop) / 80px icon-only (tablet) / collapsed (mobile)

Navigation items:
1. Payment Method Advisor (lightbulb icon)
2. Setup Wizard (settings/sliders icon)
3. Transaction Manager (receipt icon)
4. Analytics & Insights (chart-bar icon)
5. Compliance & Settings (shield-check icon)

Bottom section (pinned):
- Help & Documentation
- Send Feedback

### 4. Footer

Height: 48px

Elements:
- Help link
- Documentation link
- System status indicator
- Copyright

## Responsive Behavior

| Breakpoint | Sidebar | Search | User Menu |
|------------|---------|--------|-----------|
| Mobile (< 640px) | Hamburger menu | Hidden | Compact |
| Tablet (640-1024px) | Icon-only | Visible | Visible |
| Desktop (> 1024px) | Full labels | Visible | Visible |

## Implementation

### Using the Provided Component

Copy the AppShell component from `shell/components/AppShell.tsx` and adapt it to your routing:

```tsx
import { AppShell } from './components/AppShell';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';

function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const currentSection = location.pathname.split('/')[1] || 'advisor';
  
  return (
    <AppShell
      currentSection={currentSection}
      onNavigate={(section) => navigate(`/${section}`)}
      user={{ name: 'Demo User', email: 'demo@example.com' }}
    >
      <Outlet />
    </AppShell>
  );
}
```

### Icons

Use Lucide React for icons:

```bash
npm install lucide-react
```

```tsx
import { Lightbulb, Settings, Receipt, BarChart3, ShieldCheck } from 'lucide-react';
```

## Styling Notes

- Use `stone` palette for neutrals
- Use `blue` for active/selected states
- Active nav item: `bg-blue-50 text-blue-600` (light) / `bg-blue-900 text-blue-400` (dark)
- Hover state: `bg-stone-100` (light) / `bg-stone-800` (dark)

## Verification

- [ ] Shell renders with header, sidebar, footer
- [ ] Navigation works between sections
- [ ] Mobile menu opens/closes correctly
- [ ] Active section is highlighted
- [ ] User menu dropdown works
- [ ] Search bar shows on desktop
- [ ] Dark mode styles apply correctly

## Next Milestone

→ [03-payment-method-advisor.md](./03-payment-method-advisor.md) — Build the recommendation engine
