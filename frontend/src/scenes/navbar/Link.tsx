import AnchorLink from "react-anchor-link-smooth-scroll";
import { SelectedPage } from "@/shared/types";

// Props define what data this Link component needs
type Props = {
  page: string; // The text of the link (e.g., "Home")
  selectedPage: SelectedPage; // The current active page
  setSelectedPage: (value: SelectedPage) => void; // Function to update the active page
};

function Link({ page, selectedPage, setSelectedPage }: Props) {
  // Convert page name to lowercase and remove spaces (for smooth-scroll target IDs)
  const lowerCasePage = page.toLowerCase().replace(/ /g, "") as SelectedPage;

  return (
    <AnchorLink
      // Smooth-scroll target (must match section IDs, e.g., <section id="home">)
      href={`#${lowerCasePage}`}

      // Update selected page state when clicked
      onClick={() => setSelectedPage(lowerCasePage)}

      // Apply "active" style if this is the currently selected page
     className={`${
      selectedPage === lowerCasePage
          ? "text-yellow-400"   // active link color
          : "text-white"         // default color
      } transition duration-300 hover:text-yellow-500`}
    >
      {/* Display link text */}
      {page}
    </AnchorLink>
  );
}

export default Link;