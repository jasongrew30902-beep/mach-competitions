import { Search, CreditCard, Trophy } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Choose Your Competition",
    description: "Browse through hundreds of amazing prizes and pick your favourites",
  },
  {
    icon: CreditCard,
    title: "Buy Your Entries",
    description: "Select how many entries you want and checkout securely",
  },
  {
    icon: Trophy,
    title: "Watch & Win",
    description: "Watch the live draw and see if you're our next big winner!",
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Winning has never been easier. Follow these simple steps to enter our competitions.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, idx) => (
            <div 
              key={step.title}
              className="relative text-center group"
            >
              {/* Connector Line */}
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-primary/20" />
              )}

              {/* Icon */}
              <div className="relative inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full mb-6 border border-primary/30 group-hover:border-primary transition-colors group-hover:shadow-[0_0_40px_hsl(43_74%_53%_/_0.3)]">
                <step.icon className="h-10 w-10 text-primary" />
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-display text-lg">
                  {idx + 1}
                </span>
              </div>

              {/* Content */}
              <h3 className="font-display text-2xl text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
