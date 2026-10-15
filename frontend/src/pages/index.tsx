import type { SelectedPage } from "@/types/types";
import { Button } from "@/components/ui/button";
import HomeHero from "@/assets/hero.jpg";
import { useNavigate } from "react-router-dom";

type Props = {
  setSelectedPage: (value: SelectedPage) => void;
};

const Home = ({ setSelectedPage }: Props) => {
  const navigate = useNavigate();

  return (
    <>
      {/* HOME SECTION */}
      <section
        id="home"
        className="relative mt-24 flex h-[640px] w-full flex-col items-end justify-end overflow-hidden bg-slate-950 pl-4 pr-8 pt-16 pb-60 text-right sm:mt-0 sm:min-h-[100dvh] sm:items-center sm:justify-center sm:px-6 sm:pt-24 sm:pb-8 sm:text-center"
      >
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0 h-full w-full">
          <img
            src={HomeHero}
            alt="Hero background"
            className="h-full w-full object-cover object-[20%_center] sm:object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-black/60 to-black/40 sm:bg-black/50"></div>
        </div>

        {/* Content */}
        <div className="relative z-20 flex w-full max-w-3xl flex-col items-end sm:mx-auto sm:items-center">
          <h1 className="mb-0 text-3xl font-extrabold tracking-tight text-white drop-shadow-xl sm:mb-1 sm:text-6xl">
            Welcome to <span className="text-white">4th & A Mile</span>
          </h1>

          <p className="mb-6 max-w-xl text-balance text-sm font-medium text-gray-200 drop-shadow-md sm:mb-8 sm:text-xl">
            Dive into NFL stats, teams, games, and more.
          </p>

          <div className="flex w-full justify-end pr-18 sm:justify-center sm:pr-0">
            <Button
              variant="default"
              size="lg"
              className="w-auto cursor-pointer border border-white/20 bg-white px-8 text-sm font-bold text-slate-950 shadow-xl transition-all hover:bg-slate-200 active:scale-95 sm:text-base"
              onClick={() => navigate("/schedule")}
            >
              Get Started
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;