"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"

const productItems = [
  {
    title: "Χαρακτηριστικά",
    href: "/features",
    description: "Ανακαλύψτε όλα τα ισχυρά χαρακτηριστικά που κάνουν το Flatify την ιδανική επιλογή για τη διαχείριση κοινοχρήστων."
  },
  {
    title: "Τιμές",
    href: "/pricing",
    description: "Απλές και διαφανείς τιμές σχεδιασμένες για κοινοχρήστες και διαχειριστές ακινήτων."
  },
  {
    title: "Ιστορικό Αλλαγών",
    href: "/changelog",
    description: "Μείνετε ενημερωμένοι με τα τελευταία χαρακτηριστικά και βελτιώσεις για τη διαχείριση κοινοχρήστων."
  },
  {
    title: "Τεκμηρίωση",
    href: "/docs",
    description: "Ολοκληρωμένους οδηγούς και εκπαιδευτικά προγράμματα για τη διαχείριση κοινοχρήστων στην Ελλάδα."
  },
]

const companyItems = [
  {
    title: "Σχετικά",
    href: "/about",
    description: "Μάθετε για την αποστολή μας να απλοποιήσουμε τη διαχείριση κοινοχρήστων στην Ελλάδα."
  },
  {
    title: "Blog",
    href: "/blog",
    description: "Ενδείξεις, καλές πρακτικές και ενημερώσεις για κοινοχρήστες και διαχειριστές ακινήτων."
  },
  {
    title: "Καριέρα",
    href: "/careers",
    description: "Ενταχθείτε στην ομάδα μας και βοηθήστε να βελτιώσουμε τη διαχείριση κοινοχρήστων στην Ελλάδα."
  },
  {
    title: "Επικοινωνία",
    href: "/contact",
    description: "Επικοινωνήστε με την ομάδα μας για υποστήριξη ή ερωτήσεις σχετικά με τη διαχείριση κοινοχρήστων."
  },
]

const resourcesItems = [
  {
    title: "Κέντρο Βοήθειας",
    href: "/help",
    description: "Βρείτε απαντήσεις σε κοινές ερωτήσεις σχετικά με τη διαχείριση κοινοχρήστων και κοινόχρηστων εξόδων."
  },
  {
    title: "Κοινότητα",
    href: "/community",
    description: "Συνδεθείτε με άλλους κοινοχρήστες και διαχειριστές ακινήτων και μοιραστείτε εμπειρίες."
  },
  {
    title: "Κατάσταση",
    href: "/status",
    description: "Ελέγξτε την τρέχουσα κατάσταση των υπηρεσιών μας και του χρόνου λειτουργίας της πλατφόρμας."
  },
  {
    title: "Αναφορά API",
    href: "/api",
    description: "Πλήρης τεκμηρίωση API για την ενσωμάτωση με συστήματα διαχείρισης ακινήτων."
  },
]

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-20">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">F</span>
            </div>
            <span className="font-semibold text-lg text-muted-foreground">Flatify</span>
          </Link>

          {/* Desktop Navigation Menu */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-muted-foreground">Προϊόν</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <div className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                          href="/"
                        >
                          <div className="mb-2 mt-4 text-lg font-medium">
                            Πλατφόρμα Flatify
                          </div>
                          <p className="text-sm leading-tight text-muted-foreground">
                            Η ολοκληρωμένη πλατφόρμα για τη διαχείριση κοινοχρήστων με ασφάλεια και διαφάνεια.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                    {productItems.map((item) => (
                      <NavigationMenuLink key={item.title} asChild>
                        <Link
                          href={item.href}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">{item.title}</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            {item.description}
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-muted-foreground">Εταιρεία</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <div className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                          href="/about"
                        >
                          <div className="mb-2 mt-4 text-lg font-medium">
                            Σχετικά με το Flatify
                          </div>
                          <p className="text-sm leading-tight text-muted-foreground">
                            Χτίζουμε το μέλλον της διαχείρισης κοινοχρήστων στην Ελλάδα με εστίαση στη διαφάνεια και την απλότητα.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                    {companyItems.map((item) => (
                      <NavigationMenuLink key={item.title} asChild>
                        <Link
                          href={item.href}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">{item.title}</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            {item.description}
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-muted-foreground">Πόροι</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <div className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                          href="/help"
                        >
                          <div className="mb-2 mt-4 text-lg font-medium">
                            Πόροι
                          </div>
                          <p className="text-sm leading-tight text-muted-foreground">
                            Όλα όσα χρειάζεστε για να πετύχετε με τη διαχείριση κοινοχρήστων, από την έναρξη έως την προηγμένη διαχείριση.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                    {resourcesItems.map((item) => (
                      <NavigationMenuLink key={item.title} asChild>
                        <Link
                          href={item.href}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">{item.title}</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            {item.description}
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Σύνδεση</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/signup">Ξεκινήστε</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
