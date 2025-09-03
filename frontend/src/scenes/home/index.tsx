import type { SelectedPage } from "../../shared/types";
import useMediaQuery from "../../hooks/useMediaQuery";
import ActionButton from "../../shared/ActionButton";


type Props = {
    
    setSelectedPage: (value: SelectedPage) => void;

}

const Home = ({ setSelectedPage }: Props) => {
    const isAboveMediumScreens = useMediaQuery("(min-width: 1060px)");
  return (
      <section id="home" className="gap-16 py-10 md:h-full md:-pb-0">
    
    
          {/* IMAGE AND MAIN HEADER */}
    </section>
  )
}

export default Home;