import { Navigation } from "@/components/navigation"
import { Hero1 } from "@/components/hero1"
import { HeroImageSection } from "@/components/hero-image-section"
import { LinearFeaturesSection } from "@/components/linear-features-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <Navigation />
        <Hero1 
          badge="🏢 Διαχείριση Κοινοχρήστων"
          heading="Flatify, απλή διαχείριση κοινοχρήστων"
          description="Η σύγχρονη πλατφόρμα για διαχείριση κοινοχρήστων στην Ελλάδα. Έξοδα, αποφάσεις, διαφάνεια."
          buttons={{
            primary: {
              text: "Ξεκινήστε",
              url: "/signup"
            },
            secondary: {
              text: "Δείτε demo", 
              url: "/demo"
            }
          }}
          image={{
            src: "/auth-illustration.svg",
            alt: "Εικονογράφηση πίνακα ελέγχου διαχείρισης κοινοχρήστων"
          }}
        />
        <HeroImageSection
          image={{
            src: "/hero.png",
            alt: "Εικονογράφηση πίνακα ελέγχου διαχείρισης κοινοχρήστων"
          }}
        />
        <LinearFeaturesSection />
        <CTASection />
        <Footer />
      </main>
    </div>
  )
}
