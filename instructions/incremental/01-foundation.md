# Milestone 1: Foundation

Set up the project foundation including design tokens, routing, and base configuration.

## Objectives

- [ ] Initialize project with React + TypeScript + Tailwind CSS v4
- [ ] Set up routing with React Router (or your framework's router)
- [ ] Import design tokens (fonts, colors)
- [ ] Create base layout structure
- [ ] Set up dark mode support

## Steps

### 1. Project Initialization

If starting fresh, create a new project:

```bash
# Vite + React + TypeScript
npm create vite@latest cmc -- --template react-ts
cd cmc
npm install

# Tailwind CSS v4
npm install tailwindcss @tailwindcss/vite
```

Or use Next.js, Remix, etc. based on your preference.

### 2. Tailwind CSS v4 Setup

In your CSS entry file (e.g., `index.css`):

```css
@import "tailwindcss";
```

For Vite, add the plugin to `vite.config.ts`:

```ts
import tailwindcss from '@tailwindcss/vite'

export default {
  plugins: [tailwindcss()]
}
```

### 3. Google Fonts

Add to your `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;600&display=swap" rel="stylesheet">
```

Or use `@font-face` in CSS for self-hosting.

### 4. Design Tokens

Copy `design-system/tokens.css` to your project and import it in your global CSS.

### 5. Routing Setup

Set up routes for all sections:

```tsx
// Example with React Router
const routes = [
  { path: '/', element: <Navigate to="/advisor" /> },
  { path: '/advisor', element: <PaymentMethodAdvisor /> },
  { path: '/setup', element: <SetupWizard /> },
  { path: '/setup/:methodId', element: <SetupWizard /> },
  { path: '/transactions', element: <TransactionManager /> },
  { path: '/transactions/:id', element: <TransactionDetail /> },
  { path: '/analytics', element: <AnalyticsInsights /> },
  { path: '/settings', element: <ComplianceSettings /> },
];
```

### 6. Dark Mode

Implement theme toggle with localStorage persistence:

```tsx
// Check system preference and stored preference
const getInitialTheme = () => {
  const stored = localStorage.getItem('theme');
  if (stored) return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

// Apply theme class to document
document.documentElement.classList.toggle('dark', theme === 'dark');
```

### 7. Base Layout

Create a minimal layout wrapper that will hold the shell:

```tsx
function App() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100">
      <RouterProvider router={router} />
    </div>
  );
}
```

## Verification

- [ ] Project runs without errors
- [ ] Tailwind utilities work (`bg-blue-600`, `dark:bg-stone-900`)
- [ ] Fonts load correctly (Inter, IBM Plex Mono)
- [ ] Routes are configured
- [ ] Dark mode toggle works
- [ ] CSS tokens are available

## Next Milestone

→ [02-shell.md](./02-shell.md) — Build the application shell
