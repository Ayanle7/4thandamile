import type { SelectedPage } from "@/shared/types";
import useMediaQuery from "@/hooks/useMediaQuery";
import ActionButton from "@/shared/ActionButton";
import HomeHero from "@/assets/hero.jpg";
import DivisionAccordion from "@/components/DivisionAccordion"; 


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

          <ActionButton setSelectedPage={setSelectedPage}>
            Get Started
          </ActionButton>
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
      className="relative bg-gray-100 min-h-screen py-20 px-4 md:px-12 text-gray-800"
    >
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-extrabold mb-4">NFL Divisions</h2>
        <p className="text-gray-600">
          Explore each division and its teams. Click a team for more stats and info.
        </p>
      </div>

      {/* Integrate the live accordion */}
      <DivisionAccordion setSelectedPage={setSelectedPage} />
    </section>
  </>
  );
};

export default Home;