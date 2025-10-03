import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

interface Hero1Props {
  badge?: string;
  heading: string;
  description: string;
  buttons?: {
    primary?: {
      text: string;
      url: string;
    };
    secondary?: {
      text: string;
      url: string;
    };
  };
  image: {
    src: string;
    alt: string;
  };
}

const Hero1 = ({
  badge = "🏢 Building Expense Management",
  heading = "Simplify building expense management with Flatify",
  description = "The modern platform for property managers and building owners to track, analyze, and optimize building expenses. Streamline operations, reduce costs, and make data-driven decisions.",
  buttons = {
    primary: {
      text: "Get started",
      url: "/signup",
    },
    secondary: {
      text: "View demo",
      url: "/demo",
    },
  },
  image = {
    src: "/hero.png",
    alt: "Building expense management dashboard illustration",
  },
}: Hero1Props) => {
  return (
    <section className="pt-32 pb-20 mt-12">
      <div className="container mx-auto px-6 sm:px-8 lg:px-20">
        <div className="flex flex-col items-start text-left gap-4">
          <div className="w-full text-left">
            <h1 className="text-pretty text-4xl font-semibold lg:text-6xl">
              {heading}
            </h1>
          </div>
          <div className="w-1/2 text-left">
            <p className="text-muted-foreground mb-8 text-sm lg:text-base font-medium">
              {description}
            </p>
          </div>
              <div className="flex w-1/2 flex-col justify-start gap-2 sm:flex-row">
                {buttons.primary && (
                  <Button asChild className="w-full sm:w-auto">
                    <Link href={buttons.primary.url}>{buttons.primary.text}</Link>
                  </Button>
                )}
                {buttons.secondary && (
                  <Button asChild variant="ghost" className="w-full sm:w-auto">
                    <Link href={buttons.secondary.url}>
                      {buttons.secondary.text}
                      <ArrowRight className="size-4" />
                    </Link>
                  </Button>
                )}
              </div>
        </div>
      </div>
    </section>
  );
};

export { Hero1 };
