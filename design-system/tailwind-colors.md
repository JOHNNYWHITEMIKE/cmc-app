# Tailwind CSS v4 Colors

CMC uses Tailwind's built-in color palettes. No custom configuration needed—just use these utility classes directly.

## Color Palette

### Primary — Blue
Use for primary actions, links, and active states.

```
bg-blue-50   bg-blue-100  bg-blue-200  bg-blue-300  bg-blue-400
bg-blue-500  bg-blue-600  bg-blue-700  bg-blue-800  bg-blue-900

text-blue-50  text-blue-100 ... text-blue-900
border-blue-50 ... border-blue-900
```

**Common usage:**
- Primary buttons: `bg-blue-600 hover:bg-blue-700 text-white`
- Links: `text-blue-600 hover:text-blue-700 dark:text-blue-400`
- Active nav: `bg-blue-50 text-blue-600 dark:bg-blue-900 dark:text-blue-400`

### Secondary — Emerald
Use for success states, confirmations, and positive feedback.

```
bg-emerald-50  ... bg-emerald-900
text-emerald-50 ... text-emerald-900
```

**Common usage:**
- Success badges: `bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200`
- Completed status: `text-emerald-600 dark:text-emerald-400`
- Positive change: `text-emerald-600`

### Neutral — Stone
Use for text, backgrounds, borders, and disabled states.

```
bg-stone-50  ... bg-stone-950
text-stone-50 ... text-stone-950
border-stone-50 ... border-stone-950
```

**Common usage:**
- Page background: `bg-stone-50 dark:bg-stone-950`
- Card background: `bg-white dark:bg-stone-900`
- Body text: `text-stone-900 dark:text-stone-100`
- Muted text: `text-stone-500 dark:text-stone-400`
- Borders: `border-stone-200 dark:border-stone-800`

### Accent — Amber
Use for warnings, alerts, and pending states.

```
bg-amber-50  ... bg-amber-900
text-amber-50 ... text-amber-900
```

**Common usage:**
- Warning badges: `bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200`
- Pending status: `text-amber-600 dark:text-amber-400`

### Error — Red
Use for errors, failures, and destructive actions.

```
bg-red-50  ... bg-red-900
text-red-50 ... text-red-900
```

**Common usage:**
- Error badges: `bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200`
- Destructive buttons: `bg-red-600 hover:bg-red-700 text-white`
- Error text: `text-red-600 dark:text-red-400`

## Status Color Mapping

| Status | Light Mode | Dark Mode |
|--------|------------|-----------|
| Pending | `text-amber-600` | `text-amber-400` |
| Completed | `text-emerald-600` | `text-emerald-400` |
| Failed | `text-red-600` | `text-red-400` |
| Disputed | `text-purple-600` | `text-purple-400` |
| Refunded | `text-blue-600` | `text-blue-400` |

## Dark Mode

Tailwind v4 uses the `dark:` variant. Always provide dark mode alternatives:

```tsx
<div className="bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100">
  <p className="text-stone-600 dark:text-stone-400">Muted text</p>
</div>
```
