# Application Shell

The persistent navigation and layout that wraps all sections.

## Design Intent

The shell provides a consistent experience across all sections with:
- Sidebar navigation for desktop
- Collapsible menu for mobile
- Global search
- User menu and notifications
- Help and feedback access

## Components

### AppShell

The main wrapper component.

```tsx
import { AppShell } from './components/AppShell';

<AppShell
  currentSection="advisor"
  onNavigate={(section) => navigate(`/${section}`)}
  user={{ name: 'Demo User', email: 'demo@example.com' }}
>
  <YourContent />
</AppShell>
```

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| children | ReactNode | Main content |
| currentSection | string | Active section ID |
| onNavigate | (section: string) => void | Navigation callback |
| user | { name, email } | Current user info |
| isDarkMode | boolean | Theme state |
| onThemeToggle | () => void | Theme toggle callback |

## Navigation Items

| ID | Label | Icon |
|----|-------|------|
| advisor | Payment Method Advisor | Lightbulb |
| setup | Setup Wizard | Settings |
| transactions | Transaction Manager | Receipt |
| analytics | Analytics & Insights | BarChart3 |
| compliance | Compliance & Settings | ShieldCheck |

## Responsive Breakpoints

- **Mobile** (< 640px): Hamburger menu, full-width content
- **Tablet** (640-1024px): Icon-only sidebar
- **Desktop** (> 1024px): Full sidebar with labels

## Customization

To adapt the shell for your implementation:

1. Replace the logo/brand
2. Add your auth provider's user data
3. Connect navigation to your router
4. Implement the search functionality
5. Wire up notifications to your backend
