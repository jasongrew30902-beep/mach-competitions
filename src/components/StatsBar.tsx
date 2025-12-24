import { Trophy, DollarSign, Users, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountdownTimer } from "./CountdownTimer";

const stats = [
  { icon: Trophy, value: "4,602", label: "Winners to Date" },
  { icon: DollarSign, value: "£7.3M", label: "In Prizes Won" },
  { icon: Users, value: "44k+", label: "Social Followers" },
];

export function StatsBar() {
  // Next draw in 2 days from now
  const nextDrawDate = new Date();
  nextDrawDate.setDate(nextDrawDate.getDate() + 2);
  nextDrawDate.setHours(20, 0, 0, 0);

  return (
    <section className="bg-secondary/50 backdrop-blur-sm border-y border-border py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-6">
          {/* Stats */}
          <div className="flex flex-wrap items-center gap-8 md:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-display text-xl md:text-2xl text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Next Draw */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Next live draw</p>
              <CountdownTimer targetDate={nextDrawDate} />
            </div>
            <Button variant="accent" size="lg" className="gap-2">
              <Play className="h-4 w-4" />
              Watch Live
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
