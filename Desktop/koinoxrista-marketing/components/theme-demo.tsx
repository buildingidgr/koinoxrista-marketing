"use client";

import { useTheme } from "@/lib/theme-provider";
import { Badge } from "@/components/ui/badge";

export function ThemeDemo() {
  const { theme } = useTheme();

  return (
    <div className="p-6 space-y-4">
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h3 className="text-2xl font-semibold">Theme Demo</h3>
            <Badge variant="secondary">{theme}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            This component demonstrates how the theme system works across different UI elements.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-primary text-primary-foreground">
              <h3 className="font-semibold">Primary Card</h3>
              <p className="text-sm opacity-90">This uses primary colors</p>
            </div>
            <div className="p-4 rounded-lg bg-secondary text-secondary-foreground">
              <h3 className="font-semibold">Secondary Card</h3>
              <p className="text-sm opacity-90">This uses secondary colors</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
          
          <div className="p-4 rounded-lg border border-border bg-muted/50">
            <h3 className="font-semibold text-foreground">Muted Background</h3>
            <p className="text-sm text-muted-foreground">
              This demonstrates muted colors and how they adapt to the theme.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
