import { useMemo, useState } from "react";
import { CompetitionCard } from "@/components/CompetitionCard";
import { competitions as allCompetitions, competitionCategories } from "@/data/competitions";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Filter, Sparkles } from "lucide-react";

function parsePriceToPence(price: string): number {
  // price comes in like "£0.99" or "99p" (we store as £x.xx)
  const cleaned = price.replace(/[^0-9.]/g, "");
  const num = Number(cleaned);
  if (Number.isFinite(num)) return Math.round(num * 100);
  return 0;
}

type SortKey = "endingSoon" | "priceLow" | "priceHigh" | "newest";

export function CompetitionBrowser() {
  const [category, setCategory] = useState<string>(competitionCategories[0]);
  const [sort, setSort] = useState<SortKey>("endingSoon");
  const [maxPricePence, setMaxPricePence] = useState<number>(299);
  const [selectedCats, setSelectedCats] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const c of competitionCategories) init[c] = false;
    return init;
  });

  const filtered = useMemo(() => {
    const activeCats = Object.entries(selectedCats)
      .filter(([, v]) => v)
      .map(([k]) => k)
      .filter((c) => c !== "All");

    let list = [...allCompetitions];

    // Category tab filter
    if (category !== "All") {
      if (category === "Featured") {
        list = list.filter((c) => Boolean(c.badge));
      } else if (category === "Ending Soon") {
        list = list
          .slice()
          .sort((a, b) => a.drawDate.getTime() - b.drawDate.getTime())
          .slice(0, 6);
      } else {
        list = list.filter((c) => c.category === category);
      }
    }

    // Sheet category filter (multi)
    if (activeCats.length) {
      list = list.filter((c) => (c.category ? activeCats.includes(c.category) : false));
    }

    // Price
    list = list.filter((c) => parsePriceToPence(c.price) <= maxPricePence);

    // Sort
    switch (sort) {
      case "endingSoon":
        list.sort((a, b) => a.drawDate.getTime() - b.drawDate.getTime());
        break;
      case "priceLow":
        list.sort((a, b) => parsePriceToPence(a.price) - parsePriceToPence(b.price));
        break;
      case "priceHigh":
        list.sort((a, b) => parsePriceToPence(b.price) - parsePriceToPence(a.price));
        break;
      case "newest":
        list.sort((a, b) => Number(b.id) - Number(a.id));
        break;
    }

    return list;
  }, [category, maxPricePence, selectedCats, sort]);

  const activeFilterCount = useMemo(() => {
    const catCount = Object.values(selectedCats).filter(Boolean).length;
    const priceActive = maxPricePence !== 299;
    return catCount + (priceActive ? 1 : 0);
  }, [maxPricePence, selectedCats]);

  const resetFilters = () => {
    setMaxPricePence(299);
    setSelectedCats(() => {
      const init: Record<string, boolean> = {};
      for (const c of competitionCategories) init[c] = false;
      return init;
    });
  };

  return (
    <section className="py-10 md:py-14">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-muted-foreground mb-3">
              <Sparkles className="h-4 w-4 text-primary" />
              Low odds • Frequent draws • Live results
            </div>
            <h1 className="font-display text-5xl md:text-6xl text-foreground leading-none">
              All Competitions
            </h1>
            <p className="text-muted-foreground mt-3 max-w-2xl">
              Browse prizes, filter by entry price and category, then enter in seconds.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              <SelectTrigger className="w-full sm:w-[220px]">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="endingSoon">Ending soon</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="priceLow">Price: low to high</SelectItem>
                <SelectItem value="priceHigh">Price: high to low</SelectItem>
              </SelectContent>
            </Select>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter className="h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <Badge className="ml-1" variant="secondary">
                      {activeFilterCount}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:max-w-md">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>

                <div className="mt-6 space-y-6">
                  <div>
                    <p className="text-sm font-semibold">Max entry price</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Up to <span className="text-primary font-semibold">£{(maxPricePence / 100).toFixed(2)}</span>
                    </p>
                    <div className="mt-4">
                      <Slider
                        value={[maxPricePence]}
                        min={25}
                        max={299}
                        step={1}
                        onValueChange={(v) => setMaxPricePence(v[0] ?? 299)}
                      />
                      <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
                        <span>£0.25</span>
                        <span>£2.99</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <p className="text-sm font-semibold">Categories</p>
                    <div className="mt-3 grid grid-cols-1 gap-3">
                      {competitionCategories
                        .filter((c) => c !== "All" && c !== "Featured" && c !== "Ending Soon")
                        .map((c) => (
                          <label key={c} className="flex items-center gap-3 cursor-pointer">
                            <Checkbox
                              checked={selectedCats[c] ?? false}
                              onCheckedChange={(checked) =>
                                setSelectedCats((prev) => ({ ...prev, [c]: Boolean(checked) }))
                              }
                            />
                            <span className="text-sm">{c}</span>
                          </label>
                        ))}
                    </div>
                  </div>

                  <Separator />

                  <div className="flex gap-3">
                    <Button variant="outline" className="w-full" onClick={resetFilters}>
                      Reset
                    </Button>
                    <Button variant="gold" className="w-full">
                      Apply
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-10">
          <Tabs value={category} onValueChange={setCategory}>
            <TabsList className="w-full flex flex-wrap h-auto justify-start bg-secondary/50 border border-border rounded-xl p-2 gap-2">
              {competitionCategories.map((c) => (
                <TabsTrigger
                  key={c}
                  value={c}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg"
                >
                  {c}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((competition, idx) => (
            <div
              key={competition.id}
              className="animate-fade-in"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              <CompetitionCard {...competition} />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            No competitions match your filters.
          </div>
        )}
      </div>
    </section>
  );
}
