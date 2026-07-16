import AnchorLink from "react-anchor-link-smooth-scroll"
import { SelectedPage } from "../types/types";

type Props = {
    children: React.ReactNode;
    setSelectedPage: (value: SelectedPage) => void;
}

const ActionButton = ({ children, setSelectedPage }: Props) => {
  return (
      <AnchorLink className="rounded-md bg-yellow-500 px-10 py-2 hover:bg-orange-500 hover:text-white"
          onClick={() => setSelectedPage(SelectedPage.ContactUs)}
          href={`#${SelectedPage.ContactUs}`}
      
      >
          {children}
    </AnchorLink>
  )
}

// Export the component so it can be used elsewhere

export default ActionButton;