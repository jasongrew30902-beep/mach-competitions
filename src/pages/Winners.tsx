import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WinnersShowcase } from "@/components/WinnersShowcase";
import { Helmet } from "react-helmet-async";

export default function Winners() {
  return (
    <>
      <Helmet>
        <title>Our Winners | Prize Rush</title>
        <meta
          name="description"
          content="See recent Prize Rush winners and the prizes they've taken home." 
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16 md:pt-28">
          <div className="container mx-auto px-4 py-12 md:py-16">
            <h1 className="font-display text-5xl md:text-6xl text-foreground mb-3">
              Our Winners
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Real people. Real prizes. We publish winners after each draw and share highlights from our live streams.
            </p>
          </div>
          <WinnersShowcase />
        </main>
        <Footer />
      </div>
    </>
  );
}
