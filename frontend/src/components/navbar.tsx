import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import Logo from "@/assets/Logo.png";
import Link from "@/components/Link";
import { SelectedPage } from "@/types/types";
import useMediaQuery from "@/hooks/useMediaQuery";
import { useState } from "react";
import ActionButton from "@/components/ActionButton";

type Props = {
  isTopofPage: boolean;
  selectedPage: SelectedPage;
  setSelectedPage: (value: SelectedPage) => void;
};

const Navbar = ({ isTopofPage, selectedPage, setSelectedPage }: Props) => {
  const FlexBetween = "flex items-center justify-between";
  const [isMenuToggled, setIsMenuToggled] = useState<boolean>(false);

  const isAboveMediumScreens = useMediaQuery("(min-width: 1060px)");

  // Background + colour behavior
  const navbarBackground = isTopofPage
    ? "bg-transparent"
    : "bg-black/80 backdrop-blur-md";
  const linkColor = isTopofPage ? "text-white" : "text-gray-800";

  return (
    <nav>
      {/* Fixed navbar at the top of the page */}
      <div
       className={`${navbarBackground} ${FlexBetween} fixed top-0 z-30 w-full h-20  py-1 md:py-0 transition-all duration-300`}
      >
        <div className={`${FlexBetween} mx-auto w-5/6`}>
          <div className={`${FlexBetween} w-full gap-8`}>
            {/* LEFT SIDE: Logo */}
            
            <img alt="logo" src={Logo} className="h-28 md:h-28 w-auto" />

            {/* RIGHT SIDE */}
            {isAboveMediumScreens ? (
              <div className={`${FlexBetween} w-full`}>
                {/* Nav Links */}
                <div className={`${FlexBetween} gap-8 text-sm ${linkColor}`}>
                  <Link
                    page="Home"
                    selectedPage={selectedPage}
                    setSelectedPage={setSelectedPage}
                  />
                  <Link
                    page="Schedule"
                    selectedPage={selectedPage}
                    setSelectedPage={setSelectedPage}
                  />
                  <Link
                    page="Division"
                    selectedPage={selectedPage}
                    setSelectedPage={setSelectedPage}
                  />
                  <Link
                    page="Contact Us"
                    selectedPage={selectedPage}
                    setSelectedPage={setSelectedPage}
                  />
                </div>

                {/* Auth Buttons */}
                <div className={`${FlexBetween} gap-6 text-sm ${linkColor}`}>
                  <p className="cursor-pointer">Sign In</p>
                  <ActionButton setSelectedPage={setSelectedPage}>
                    Register
                  </ActionButton>
                </div>
              </div>
            ) : (
              // Mobile hamburger
              <button
                className="rounded-full bg-yellow-500 p-2"
                onClick={() => setIsMenuToggled(!isMenuToggled)}
              >
                <Bars3Icon className="h-6 w-6 text-white" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/*  MOBILE MENU */}
      {!isAboveMediumScreens && isMenuToggled && (
        <div className="fixed right-0 bottom-0 z-40 h-full w-[300px] bg-gray-900 text-white drop-shadow-xl transition-transform">
          {/* CLOSE ICON */}
          <div className="flex justify-end p-12">
            <button onClick={() => setIsMenuToggled(!isMenuToggled)}>
              <XMarkIcon className="h-6 w-6 text-gray-300" />
            </button>
          </div>

          {/* MENU ITEMS */}
          <div className="ml-[25%] flex flex-col gap-10 text-2xl">
            <Link
              page="Home"
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
            <Link
              page="Schedule"
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
            <Link
              page="Division"
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
            <Link
              page="Contact Us"
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;