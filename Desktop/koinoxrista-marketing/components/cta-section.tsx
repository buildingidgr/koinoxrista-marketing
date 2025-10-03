import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6 sm:px-8 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-center">
          {/* Text Content */}
          <div className="lg:col-span-8">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
              <span>Σχεδιάστε το παρόν. Χτίστε το μέλλον.</span>
            </h3>
          </div>
          
          {/* CTA Buttons */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row gap-4 justify-end">
            <Button variant="outline" asChild>
              <Link href="/contact">Επικοινωνία</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Ξεκινήστε</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
