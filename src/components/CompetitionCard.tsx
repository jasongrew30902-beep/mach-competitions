import { Button } from "@/components/ui/button";
import { CountdownTimer } from "./CountdownTimer";
import { Progress } from "@/components/ui/progress";

interface CompetitionCardProps {
  id: string;
  title: string;
  image: string;
  price: string;
  drawDate: Date;
  ticketsSold: number;
  totalTickets: number;
  cashAlternative?: string;
  badge?: string;
}

export function CompetitionCard({
  title,
  image,
  price,
  drawDate,
  ticketsSold,
  totalTickets,
  cashAlternative,
  badge,
}: CompetitionCardProps) {
  const percentSold = Math.round((ticketsSold / totalTickets) * 100);

  return (
    <div className="group relative bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_40px_hsl(43_74%_53%_/_0.15)]">
      {/* Badge */}
      {badge && (
        <div className="absolute top-3 left-3 z-10 px-3 py-1 bg-accent text-accent-foreground text-xs font-bold uppercase rounded-full">
          {badge}
        </div>
      )}

      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
        
        {/* Countdown Overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <div className="bg-background/80 backdrop-blur-sm rounded-lg px-3 py-2">
            <p className="text-[10px] text-muted-foreground mb-1">Draw ends in:</p>
            <CountdownTimer targetDate={drawDate} compact />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Progress */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-muted-foreground">
              {ticketsSold.toLocaleString()} / {totalTickets.toLocaleString()}
            </span>
            <span className="text-primary font-semibold">{percentSold}%</span>
          </div>
          <Progress value={percentSold} className="h-2" />
        </div>

        {/* Title */}
        <h3 className="font-display text-xl text-foreground mb-1 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        {/* Cash Alternative */}
        {cashAlternative && (
          <p className="text-xs text-muted-foreground mb-3">
            Cash Alternative: <span className="text-primary">{cashAlternative}</span>
          </p>
        )}

        {/* Price & CTA */}
        <div className="flex items-center justify-between gap-3 mt-4">
          <div>
            <p className="text-xs text-muted-foreground">Entry from</p>
            <p className="font-display text-xl text-primary">{price}</p>
          </div>
          <Button variant="gold" size="sm">
            Enter Now
          </Button>
        </div>
      </div>
    </div>
  );
}
