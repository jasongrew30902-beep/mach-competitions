import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";
import { useState, useEffect } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import prizeCash from "@/assets/prize-cash.jpg";
import prizeCar from "@/assets/prize-car.jpg";
import prizeHoliday from "@/assets/prize-holiday.jpg";
import { CountdownTimer } from "./CountdownTimer";

const heroSlides = [
  {
    title: "£20,000",
    subtitle: "TAX FREE CASH",
    price: "99p per entry",
    badge: "FEATURED",
    image: prizeCash,
    endsAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
  },
  {
    title: "DREAM HOLIDAY",
    subtitle: "BEACH ESCAPE",
    price: "49p per entry",
    badge: "POPULAR",
    image: prizeHoliday,
    endsAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
  },
  {
    title: "LUXURY CAR",
    subtitle: "WIN YOUR DREAM RIDE",
    price: "£2.99 per entry",
    badge: "NEW",
    image: prizeCar,
    endsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const slide = heroSlides[currentSlide];

  return (
    <section className="relative min-h-[72vh] md:min-h-[80vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left copy */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-4 py-1 bg-accent/15 border border-accent/60 rounded-full text-accent text-sm font-semibold mb-6">
              {slide.badge}
              <span className="text-muted-foreground font-medium">•</span>
              <span className="text-muted-foreground font-medium">Live draw</span>
            </span>

            <h1 className="font-display text-6xl sm:text-7xl md:text-[5.5rem] lg:text-[6.5rem] text-foreground leading-none">
              {slide.title}
            </h1>
            <p className="font-display text-2xl md:text-4xl text-gradient-gold mt-3">
              {slide.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-3 bg-background/60 backdrop-blur border border-border rounded-xl px-4 py-3">
                <div>
                  <p className="text-[11px] text-muted-foreground">Ends in</p>
                  <CountdownTimer targetDate={slide.endsAt} />
                </div>
                <div className="h-8 w-px bg-border" />
                <div>
                  <p className="text-[11px] text-muted-foreground">Entry from</p>
                  <p className="font-display text-2xl text-primary leading-none">{slide.price}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Button variant="gold" size="xl" className="sm:min-w-[200px]">
                Enter Now
              </Button>
              <Button variant="hero" size="xl" className="sm:min-w-[200px] gap-2">
                <PlayCircle className="h-5 w-5" />
                Watch live draws
              </Button>
            </div>

            {/* Slide Indicators */}
            <div className="flex items-center gap-2 mt-8">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1 rounded-full transition-all duration-300 ${
                  idx === currentSlide 
                    ? "w-8 bg-primary" 
                    : "w-4 bg-muted-foreground/50 hover:bg-muted-foreground"
                }`}
              />
            ))}
          </div>

            <p className="text-xs text-muted-foreground mt-4 max-w-xl">
              Entrants must answer a simple question. Free postal entry available. 18+ only.
            </p>
          </div>

          {/* Right hero card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-primary/20 bg-card/40 backdrop-blur shadow-[0_0_60px_hsl(43_74%_53%_/_0.15)]">
              <img src={slide.image} alt={slide.subtitle} className="w-full h-[360px] sm:h-[420px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center rounded-full bg-primary text-primary-foreground text-xs font-bold px-3 py-1">
                  {slide.price.toUpperCase()}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-background/80 backdrop-blur rounded-xl p-4 border border-border">
                  <p className="text-xs text-muted-foreground">Draw ends in</p>
                  <div className="mt-1 flex items-end justify-between gap-3">
                    <CountdownTimer targetDate={slide.endsAt} />
                    <Button variant="gold" size="sm">Enter</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-background/50 hover:bg-background/80 rounded-full text-foreground transition-all hover:scale-110"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-background/50 hover:bg-background/80 rounded-full text-foreground transition-all hover:scale-110"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </section>
  );
}
