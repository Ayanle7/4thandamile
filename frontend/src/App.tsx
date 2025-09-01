import Navbar from "@/scenes/navbar"; // Import the Navbar component
import { useState } from "react";     // Import React hook for state management
import { SelectedPage } from "@/shared/types";

export default function App() {
  // Track which page is currently selected (default = "Home")
  const [selectedPage, setSelectedPage] = useState<SelectedPage>(SelectedPage.Home);

  return (
    <div>
      {/* Pass state and updater function as props to Navbar */}
      <Navbar
        selectedPage={selectedPage}         // Active page
        setSelectedPage={setSelectedPage}   // Function to update active page
      />
    </div>
  );
}