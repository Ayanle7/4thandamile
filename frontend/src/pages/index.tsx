import type { SelectedPage } from "@/types/types";
import useMediaQuery from "@/hooks/useMediaQuery";
import { Button } from "@/components/ui/button"; // Shadcn UI Button
import { Card, CardContent, CardHeader } from "@/components/ui/card"; // Optional for sections
import HomeHero from "@/assets/hero.jpg";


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

    </>
  );
};

export default Home;