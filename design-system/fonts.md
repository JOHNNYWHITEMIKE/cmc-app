# Typography — Google Fonts Setup

CMC uses two Google Fonts families for a clean, professional look.

## Fonts

### Inter — Headings & Body
A modern, geometric sans-serif with excellent readability.

**Import:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

**CSS:**
```css
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

### IBM Plex Mono — Code & Technical
A monospace font for API keys, transaction IDs, and code snippets.

**Import:**
```html
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&display=swap" rel="stylesheet">
```

**CSS:**
```css
font-family: 'IBM Plex Mono', ui-monospace, monospace;
```

## Type Scale

### Headings

| Element | Size | Weight | Line Height | Letter Spacing |
|---------|------|--------|-------------|----------------|
| H1 | 2.5rem (40px) | 800 | 1.2 | -0.02em |
| H2 | 2rem (32px) | 700 | 1.3 | -0.01em |
| H3 | 1.5rem (24px) | 700 | 1.4 | 0 |
| H4 | 1.25rem (20px) | 600 | 1.4 | 0 |

### Body Text

| Variant | Size | Weight | Line Height |
|---------|------|--------|-------------|
| Large | 1.125rem (18px) | 400 | 1.5 |
| Base | 1rem (16px) | 400 | 1.6 |
| Small | 0.875rem (14px) | 400 | 1.5 |
| XSmall | 0.75rem (12px) | 500 | 1.4 |

### Monospace

| Variant | Size | Weight | Line Height |
|---------|------|--------|-------------|
| Base | 0.875rem (14px) | 400 | 1.6 |
| Small | 0.75rem (12px) | 400 | 1.5 |

## Tailwind Classes

```tsx
// Headings
<h1 className="text-4xl font-extrabold tracking-tight">Page Title</h1>
<h2 className="text-3xl font-bold">Section Title</h2>
<h3 className="text-2xl font-bold">Card Title</h3>
<h4 className="text-xl font-semibold">Subsection</h4>

// Body
<p className="text-base">Regular body text</p>
<p className="text-sm text-stone-600 dark:text-stone-400">Muted/secondary text</p>
<p className="text-lg font-medium">Emphasized text</p>

// Monospace
<code className="font-mono text-sm">txn_abc123xyz</code>
<span className="font-mono text-xs">API_KEY_***</span>
```

## Usage Examples

```tsx
// Page header
<div>
  <h1 className="text-2xl font-bold text-stone-900 dark:text-white">
    Analytics & Insights
  </h1>
  <p className="text-stone-600 dark:text-stone-400 mt-1">
    Track your revenue and discover opportunities
  </p>
</div>

// Transaction ID
<span className="font-mono text-xs text-stone-500 dark:text-stone-400">
  txn_8f7d6e5c4b3a2190
</span>

// Amount display
<span className="text-2xl font-bold tabular-nums">
  $12,450.00
</span>
```
