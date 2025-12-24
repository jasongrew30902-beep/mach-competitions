import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { StatsBar } from "@/components/StatsBar";
import { FeaturedCompetitions } from "@/components/FeaturedCompetitions";
import { HowItWorks } from "@/components/HowItWorks";
import { WinnersShowcase } from "@/components/WinnersShowcase";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Prize Rush | Win Amazing Prizes - UK Competition Site</title>
        <meta 
          name="description" 
          content="Enter exciting competitions to win cash prizes, luxury items, holidays and more. UK's most trusted prize competition website with live draws and instant wins." 
        />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16 md:pt-28">
          <HeroSection />
          <StatsBar />
          <FeaturedCompetitions />
          <HowItWorks />
          <WinnersShowcase />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Index;
