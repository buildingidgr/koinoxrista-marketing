# Theme System

This project includes a comprehensive dark/light theme system built with React Context and CSS custom properties.

## Features

- **Three Theme Modes**: Light, Dark, and System (follows OS preference)
- **Persistent Storage**: Theme preference is saved to localStorage
- **Smooth Transitions**: CSS transitions for theme switching
- **Accessible**: Proper ARIA labels and screen reader support
- **TypeScript Support**: Fully typed theme context and hooks

## Usage

### Theme Provider

The `ThemeProvider` wraps your app and provides theme context:

```tsx
import { ThemeProvider } from "@/lib/theme-provider";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider defaultTheme="system" storageKey="app-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### Theme Hook

Use the `useTheme` hook to access and control the theme:

```tsx
import { useTheme } from "@/lib/theme-provider";

function MyComponent() {
  const { theme, setTheme } = useTheme();
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme("dark")}>Dark</button>
      <button onClick={() => setTheme("light")}>Light</button>
      <button onClick={() => setTheme("system")}>System</button>
    </div>
  );
}
```

### Theme Toggle Component

A ready-to-use theme toggle component:

```tsx
import { ThemeToggle } from "@/components/theme-toggle";

function Navigation() {
  return (
    <nav>
      {/* other nav items */}
      <ThemeToggle />
    </nav>
  );
}
```

## CSS Variables

The theme system uses CSS custom properties defined in `globals.css`:

- `--background` / `--foreground`: Main background and text colors
- `--card` / `--card-foreground`: Card backgrounds and text
- `--primary` / `--primary-foreground`: Primary brand colors
- `--secondary` / `--secondary-foreground`: Secondary colors
- `--muted` / `--muted-foreground`: Muted/subtle colors
- `--border` / `--input`: Border and input colors
- `--ring`: Focus ring colors
- `--destructive`: Error/danger colors

## Tailwind Integration

All theme colors are automatically available as Tailwind classes:

```tsx
<div className="bg-background text-foreground">
  <div className="bg-card text-card-foreground border border-border">
    <h1 className="text-primary">Primary heading</h1>
    <p className="text-muted-foreground">Muted text</p>
  </div>
</div>
```

## Customization

To customize theme colors, edit the CSS custom properties in `globals.css`:

```css
:root {
  --primary: oklch(0.208 0.042 265.755);
  --primary-foreground: oklch(0.984 0.003 247.858);
  /* ... other colors */
}

.dark {
  --primary: oklch(0.929 0.013 255.508);
  --primary-foreground: oklch(0.208 0.042 265.755);
  /* ... other colors */
}
```

## Browser Support

- Modern browsers with CSS custom properties support
- Graceful fallback for older browsers
- System theme detection via `prefers-color-scheme` media query
