import { ArrowRight, Zap, Shield, Layers, BarChart3, Users, Receipt, TrendingUp, FileText, PieChart } from "lucide-react"

const features = [
  {
    icon: Receipt,
    title: "Διαχείριση Κοινόχρηστων Εξόδων",
    description: "Αυτόματη καταγραφή και διανομή κοινόχρηστων εξόδων μεταξύ των κοινοχρήστων με έξυπνη σάρωση αποδείξεων και υπολογισμό μεριδίων."
  },
  {
    icon: Shield,
    title: "Ασφαλής Διαχείριση",
    description: "Ασφαλής διαχείριση δεδομένων κοινοχρήστων με κρυπτογράφηση και συμμόρφωση με τον ευρωπαϊκό κανονισμό προστασίας δεδομένων (GDPR)."
  },
  {
    icon: BarChart3,
    title: "Αναλυτικά Στοιχεία Κοινοχρήστων",
    description: "Παρακολουθήστε τα κοινόχρηστα έξοδα, τα μερίδια κάθε κοινοχρήστη και τις οικονομικές υποχρεώσεις σε πραγματικό χρόνο."
  },
  {
    icon: FileText,
    title: "Αυτοματοποιημένες Αναφορές",
    description: "Δημιουργήστε αυτόματα αναφορές για τους κοινοχρήστες με λεπτομέρειες εξόδων, υπολοίπων και επόμενων πληρωμών."
  },
  {
    icon: Users,
    title: "Συνεργασία Κοινοχρήστων",
    description: "Ενεργοποιήστε την επικοινωνία και συνεργασία μεταξύ των κοινοχρήστων για αποφάσεις, ψηφοφορίες και διαχείριση κοινόχρηστων χώρων."
  },
  {
    icon: TrendingUp,
    title: "Διαφανής Διαχείριση",
    description: "Διασφαλίστε διαφάνεια και δικαιοσύνη στη διανομή εξόδων και τη λήψη αποφάσεων μεταξύ των κοινοχρήστων."
  }
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Δημιουργήθηκε για κοινοχρήστες στην Ελλάδα
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Το Flatify σχεδιάστηκε ειδικά για την ελληνική αγορά κοινοχρήστων, κατανοώντας τις μοναδικές προκλήσεις 
            και τις νομικές απαιτήσεις της διαχείρισης κοινόχρηστων χώρων στην Ελλάδα.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 bg-background rounded-lg border border-border hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
