import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import Logo from "@/assets/Logo.png";


type Props = {};

const Navbar = (props: Props) => {

  const FlexBetween = "flex items-center justify-between";
  return (
    <nav>
      <div className={`${FlexBetween} fixed top-0 z-30 w-full py-6`}>

        <div className={`${FlexBetween} mx-auto w-5/6`} >
          <div className={`${FlexBetween} w-full gap-16`}>

              {/* LEFT SIDE */}
            <img alt="logo" src={Logo} className="h-30 w-auto" />



            {/* RIGHT SIDE */}
            <div className={`${FlexBetween} w-full`}>

              <div className={`${FlexBetween} gap-8 text-sm`}>
                <p>Home</p>
                <p>Schedule</p>
                <p>Division</p>
                <p>Contact Us</p>
              </div>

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