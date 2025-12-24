import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HowItWorks } from "@/components/HowItWorks";
import { Helmet } from "react-helmet-async";

export default function HowItWorksPage() {
  return (
    <>
      <Helmet>
        <title>How It Works | Prize Rush</title>
        <meta
          name="description"
          content="Learn how to enter Prize Rush competitions, watch live draws, and claim your prizes." 
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16 md:pt-28">
          <div className="container mx-auto px-4 py-12 md:py-16">
            <h1 className="font-display text-5xl md:text-6xl text-foreground mb-3">
              How It Works
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Pick a prize, choose your entries, then watch the draw live. Simple, transparent, and fun.
            </p>
          </div>
          <HowItWorks />
        </main>
        <Footer />
      </div>
    </>
  );
}
