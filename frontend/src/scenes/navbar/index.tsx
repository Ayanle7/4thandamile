import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid"; // Icons (currently unused)
import Logo from "@/assets/Logo.png"; // Project logo
import Link from "@/scenes/navbar/Link"; // Custom Link component with smooth-scroll
import { SelectedPage } from "@/shared/types";

// Props expected by the Navbar component
type Props = {
  selectedPage: SelectedPage; // Current active page
  setSelectedPage: (value: SelectedPage) => void; // Function to update active page
};

const Navbar = ({ selectedPage, setSelectedPage }: Props) => {
  // Utility class for flexbox layout with spacing
  const FlexBetween = "flex items-center justify-between";

  return (
    <nav>
      {/* Fixed navbar at the top of the page */}
      <div className={`${FlexBetween} fixed top-0 z-30 w-full py-6`}>
        <div className={`${FlexBetween} mx-auto w-5/6`}>
          <div className={`${FlexBetween} w-full gap-16`}>
            
            {/* LEFT SIDE: Logo */}
            <img alt="logo" src={Logo} className="h-32 w-auto" />

            {/* RIGHT SIDE: Navigation links + auth buttons */}
            <div className={`${FlexBetween} w-full`}>
              
              {/* Nav Links */}
              <div className={`${FlexBetween} gap-8 text-sm`}>
                <Link page="Home" selectedPage={selectedPage} setSelectedPage={setSelectedPage} />
                <Link page="Schedule" selectedPage={selectedPage} setSelectedPage={setSelectedPage} />
                <Link page="Division" selectedPage={selectedPage} setSelectedPage={setSelectedPage} />
                <Link page="Contact Us" selectedPage={selectedPage} setSelectedPage={setSelectedPage} />
              </div>

              {/* Auth Buttons */}
              <div className={`${FlexBetween} gap-8 text-sm`}>
                <p>Sign In</p>
                <button>Register</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;