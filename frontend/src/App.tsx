import Navbar from "@/components/navbar"; // Import the Navbar component
import { useEffect, useState } from "react"; // React hooks
import { SelectedPage } from "@/shared/types";
import Home from "@/pages/index";



export default function App() {
  // Track which page is currently selected (default = "Home")
  const [selectedPage, setSelectedPage] = useState<SelectedPage>(SelectedPage.Home);
  const [isTopOfPage, setIsTopOfPage] = useState<boolean>(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setIsTopOfPage(true);
        setSelectedPage(SelectedPage.Home); 
      } else {
        setIsTopOfPage(false); 
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      {/* Pass state and updater function as props to Navbar */}
      <Navbar
        isTopOfPage={isTopOfPage} 
        selectedPage={selectedPage} // Active page
        setSelectedPage={setSelectedPage} // Function to update active page
      />
      <Home setSelectedPage={setSelectedPage} />
    </div>
  );
}