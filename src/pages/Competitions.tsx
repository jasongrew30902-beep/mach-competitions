import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CompetitionBrowser } from "@/components/CompetitionBrowser";
import { Helmet } from "react-helmet-async";

export default function Competitions() {
  return (
    <>
      <Helmet>
        <title>All Competitions | Prize Rush</title>
        <meta
          name="description"
          content="Browse all Prize Rush competitions: cash, tech, holidays, cars and instant wins. Sort and filter to find your next win."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16 md:pt-28">
          <CompetitionBrowser />
        </main>
        <Footer />
      </div>
    </>
  );
}
