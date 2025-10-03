import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const features = [
    {
      title: "Σχεδιασμένο για γραφεία κοινοχρήστων",
      image: "/hero.png",
      description: "Ειδικά σχεδιασμένο για τις ανάγκες των γραφείων κοινοχρήστων και αυτόνομων διαχειριστών"
    },
    {
      title: "Γρήγορη και απλή χρήση",
      image: "/hero.png", 
      description: "Διαχείριση πολλαπλών κτιρίων και κοινοχρήστων με ελάχιστο κόπο"
    },
    {
      title: "Διαφανής διαχείριση",
      image: "/hero.png",
      description: "Πλήρης διαφάνεια και αναφορά για όλους τους κοινοχρήστες"
    }
];

export function LinearFeaturesSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6 sm:px-8 lg:px-20">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Σχεδιασμένο για<br />
              γραφεία κοινοχρήστων
            </h2>
          </div>
          <div className="lg:col-span-5 self-end flex flex-col justify-end">
              <p className="text-base text-muted-foreground mb-4 font-medium">
                Το Flatify χτίστηκε με βάση τις πρακτικές των καλύτερων 
                γραφείων κοινοχρήστων: διαφάνεια στις οικονομικές διαχειρίσεις, 
                ψηφιακή επικοινωνία και απομακρυσμένη πρόσβαση.{" "}
                <Link 
                  href="/switch" 
                  className="inline-flex items-center gap-1 text-foreground hover:text-foreground/80 transition-colors"
                >
                  Κάντε την αλλαγή
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </p>
          </div>
        </div>

        {/* Features Carousel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden rounded-lg border border-border bg-background hover:shadow-lg transition-all duration-300">
                {/* Image */}
                <div className="aspect-video overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <div className="flex items-end justify-between mb-4">
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                    <Button
                      variant="outline"
                      size="icon"
                      className="w-8 h-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
