import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-provider";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "greek"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Flatify - Εργαλείο Ειδικά Σχεδιασμένο για Διαχείριση Κοινοχρήστων",
  description: "Η σύγχρονη πλατφόρμα για διαχείριση κοινοχρήστων στην Ελλάδα. Έξοδα, αποφάσεις, διαφάνεια.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="el" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
      </head>
      <body
        className={`${interTight.variable} font-sans antialiased`}
      >
        <ThemeProvider
          defaultTheme="system"
          storageKey="koinoxrista-theme"
        >
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
