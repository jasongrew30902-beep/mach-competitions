import { CompetitionCard } from "./CompetitionCard";
import { Button } from "@/components/ui/button";
import { competitions, competitionCategories } from "@/data/competitions";
import { Link } from "react-router-dom";

export function FeaturedCompetitions() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">
              Featured Competitions
            </h2>
            <p className="text-muted-foreground">
              Don't miss your chance to win amazing prizes
            </p>
          </div>
          <Button asChild variant="hero" size="lg">
            <Link to="/competitions">View All Competitions</Link>
          </Button>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 overflow-x-auto pb-2">
          {competitionCategories.map((category, idx) => (
            <Button
              key={category}
              variant={idx === 0 ? "gold" : "outline"}
              size="sm"
              className="whitespace-nowrap"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Competition Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {competitions.map((competition, idx) => (
            <div
              key={competition.id}
              className="animate-fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <CompetitionCard {...competition} />
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Competitions
          </Button>
        </div>
      </div>
    </section>
  );
}
