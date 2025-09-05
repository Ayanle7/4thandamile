import type { SelectedPage } from "../../shared/types";
import useMediaQuery from "../../hooks/useMediaQuery";
import ActionButton from "../../shared/ActionButton";
import HomeHero from "@/assets/hero.jpg"; // <-- Import your hero image

type Props = {
  setSelectedPage: (value: SelectedPage) => void;
};

const Home = ({ setSelectedPage }: Props) => {
  const isAboveMediumScreens = useMediaQuery("(min-width: 1060px)");

  return (
    <section id="home" className="gap-16 py-10 md:h-full md:pb-0">
      {/* IMAGE AND MAIN HEADER */}
      <div>
        {/* MAIN HEADER */}
        <div>
          {/* HEADINGS */}
          <div>
            {/* Placeholder for heading text */}
            <h1 className="text-4xl font-bold">Welcome to 4thandamile</h1>
            <p className="mt-4 text-lg text-gray-700">
              NFL stats, schedules, and insights all in one place.
            </p>
          </div>
        </div>

        {/* HERO IMAGE */}
        <div className="mt-8">
          <img alt="home hero" src={HomeHero} className="w-full h-auto rounded-lg shadow-lg" />
        </div>

        {/* CALL TO ACTION */}
        <div className="mt-6">
          <ActionButton setSelectedPage={setSelectedPage}>
            Get Started
          </ActionButton>
        </div>
      </div>
    </section>
  );
};

export default Home;