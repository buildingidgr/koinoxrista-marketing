import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
            Simplify building expense management with{" "}
            <span className="text-primary">Flatify</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            The modern platform for property managers and building owners to track, analyze, 
            and optimize building expenses. Streamline operations, reduce costs, and make data-driven decisions.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" asChild className="w-full sm:w-auto">
            <Link href="/signup">Get started</Link>
          </Button>
          <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
            <Link href="/demo">View demo</Link>
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="text-sm text-muted-foreground mb-8">
          <p>Trusted by property managers at</p>
          <div className="flex justify-center items-center space-x-8 mt-4 opacity-60">
            <span className="font-semibold">CBRE</span>
            <span className="font-semibold">JLL</span>
            <span className="font-semibold">Colliers</span>
            <span className="font-semibold">Cushman & Wakefield</span>
          </div>
        </div>
      </div>
    </section>
  )
}
