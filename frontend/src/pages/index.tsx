import type { SelectedPage } from "@/types/types";
import useMediaQuery from "@/hooks/useMediaQuery";
import { Button } from "@/components/ui/button";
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
        className="relative w-full h-[640px] sm:min-h-[100dvh] flex flex-col items-center justify-center text-center text-white px-4 pt-16 pb-12 sm:px-6 sm:pt-0 overflow-hidden bg-slate-950 mt-24 sm:mt-0"
      >
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <img 
            src={HomeHero} 
            alt="Hero background" 
            className="w-full h-full object-cover object-[20%_center] sm:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-black/60 to-black/40 sm:bg-black/50"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center">
          <h1 className="text-3xl sm:text-6xl font-extrabold tracking-tight mb-3 sm:mb-4 drop-shadow-xl">
            Welcome to <span className="text-sky-400">4thandamile</span>
          </h1>
          
          <p className="text-sm sm:text-xl font-medium mb-6 sm:mb-8 text-gray-200 max-w-xl text-balance drop-shadow-md">
            NFL stats, schedules, and insights — all in one place.
          </p>

          <Button
            variant="default"
            size="lg"
            className="w-auto px-8 shadow-xl text-sm sm:text-base font-bold bg-sky-500 hover:bg-sky-400 text-slate-950 transition-all transform active:scale-95"
            onClick={() => setSelectedPage(SelectedPage.Division)}
          >
            Get Started
          </Button>
        </div>

        {isAboveMediumScreens && (
          <div className="absolute bottom-10 z-10 text-sm font-medium text-gray-300 animate-bounce">
            Scroll down for more ↓
          </div>
        )}
      </section>
    </>
  );
};

export default Home;