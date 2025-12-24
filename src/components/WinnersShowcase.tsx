import { Star, Quote } from "lucide-react";

const winners = [
  {
    name: "Sarah M.",
    location: "London",
    prize: "£10,000 Cash",
    quote: "I couldn't believe it when they called my name! Changed my life!",
    initials: "SM",
  },
  {
    name: "James P.",
    location: "Manchester",
    prize: "Luxury Watch",
    quote: "Best 99p I ever spent. The whole experience was incredible!",
    initials: "JP",
  },
  {
    name: "Emily R.",
    location: "Birmingham",
    prize: "Dream Holiday",
    quote: "We're going to the Maldives! Thank you Prize Rush!",
    initials: "ER",
  },
];

export function WinnersShowcase() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Recent Winners
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Real people winning real prizes. You could be next!
          </p>
        </div>

        {/* Winners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {winners.map((winner, idx) => (
            <div
              key={winner.name}
              className="relative bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 group animate-fade-in"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/20" />

              {/* Avatar */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <span className="font-display text-xl text-primary-foreground">
                    {winner.initials}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{winner.name}</p>
                  <p className="text-xs text-muted-foreground">{winner.location}</p>
                </div>
              </div>

              {/* Prize */}
              <div className="mb-4">
                <p className="text-xs text-muted-foreground">Won</p>
                <p className="font-display text-2xl text-gradient-gold">{winner.prize}</p>
              </div>

              {/* Quote */}
              <p className="text-muted-foreground italic text-sm">
                "{winner.quote}"
              </p>

              {/* Stars */}
              <div className="flex items-center gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
