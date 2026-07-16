import type { SelectedPage } from "@/types/types";
import useMediaQuery from "@/hooks/useMediaQuery";
import { Button } from "@/components/ui/button"; // Shadcn UI Button
import { Card, CardContent, CardHeader } from "@/components/ui/card"; // Optional for sections
import HomeHero from "@/assets/hero.jpg";
import DivisionAccordion from "@/components/DivisionAccordion";
import { Separator } from "@radix-ui/react-separator";
import { cn } from "@/utils/utils";



type Props = {
  setSelectedPage: (value: SelectedPage) => void;
};

const Home = ({ setSelectedPage }: Props) => {
  const isAboveMediumScreens = useMediaQuery("(min-width: 1060px)");

  return (
    <>
      {/* HOME SECTION */}
      <section
        id="home"
        className="relative bg-cover bg-center h-screen flex flex-col items-center justify-center text-center text-white"
        style={{ backgroundImage: `url(${HomeHero})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 max-w-2xl px-4">
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
            Welcome to 4thandamile
          </h1>
          <p className="text-lg mb-6 text-gray-200">
            NFL stats, schedules, and insights — all in one place.
          </p>

          <Button
            variant="default"
            size="lg"
            className="shadow-lg"
            onClick={() => setSelectedPage(SelectedPage.Division)}
          >
            Get Started
          </Button>
        </div>

        {isAboveMediumScreens && (
          <div className="absolute bottom-10 text-sm text-gray-300">
            Scroll down for more ↓
          </div>
        )}
      </section>

      {/* DIVISION SECTION */}
      <section
        id="division"
        className="relative bg-gray-50 min-h-screen py-20 px-4 md:px-12 text-gray-800"
      >
        <div className="max-w-6xl mx-auto text-center mb-16">
          <Card className="bg-white shadow-xl">
            <CardHeader>
              <h2 className="text-4xl font-extrabold mb-2">NFL Divisions</h2>
              <p className="text-gray-600">
                Explore each division and its teams. Click a team for more stats and info.
              </p>
            </CardHeader>
            <CardContent>
              {/* Integrate the live accordion */}
              <DivisionAccordion setSelectedPage={setSelectedPage} />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
};

export default Home;