import type { SelectedPage } from "../../shared/types";
import useMediaQuery from "../../hooks/useMediaQuery";
import ActionButton from "../../shared/ActionButton";


type Props = {
    
    setSelectedPage: (value: SelectedPage) => void;

}

const Home = ({setSelectedPage } : Props) => {
  return (
    <div>index</div>
  )
}

export default Home;