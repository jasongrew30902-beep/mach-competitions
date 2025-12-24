import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const mockResults = [
  {
    id: "r1",
    prize: "£20,000 Tax Free Cash",
    drawDate: "Dec 22, 2025",
    winningEntry: "PR-10482",
    winner: "Sarah M. (Manchester)",
  },
  {
    id: "r2",
    prize: "Latest iPhone Pro Max",
    drawDate: "Dec 21, 2025",
    winningEntry: "PR-09117",
    winner: "Michael D. (Belfast)",
  },
  {
    id: "r3",
    prize: "Dream Beach Holiday",
    drawDate: "Dec 18, 2025",
    winningEntry: "PR-07731",
    winner: "Aoife K. (Dublin)",
  },
];

export default function Results() {
  return (
    <>
      <Helmet>
        <title>Draw Results | Prize Rush</title>
        <meta
          name="description"
          content="Check the latest draw results and verify winning entry numbers." 
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16 md:pt-28">
          <div className="container mx-auto px-4 py-12 md:py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="font-display text-5xl md:text-6xl text-foreground mb-3">
                  Draw Results
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Results are published after each live draw. You can also search your entry number below.
                </p>
              </div>
              <div className="w-full md:w-[360px]">
                <div className="flex gap-2">
                  <Input placeholder="Search entry number (e.g., PR-10482)" />
                  <Button variant="gold">Search</Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
              {mockResults.map((r) => (
                <Card key={r.id} className="border-border bg-card/60 backdrop-blur">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <CardTitle className="font-display text-2xl leading-tight">
                        {r.prize}
                      </CardTitle>
                      <Badge variant="secondary">{r.drawDate}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-sm">
                      <p className="text-muted-foreground">Winner</p>
                      <p className="text-foreground font-medium">{r.winner}</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground">Winning Entry</p>
                      <p className="text-primary font-semibold">{r.winningEntry}</p>
                    </div>
                    <Button variant="outline" className="w-full">
                      View Entry List (PDF)
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
