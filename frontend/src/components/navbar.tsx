import { useState } from "react"
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid"

import Logo from "@/assets/Logo.png"
import ActionButton from "@/components/ActionButton"
import Link from "@/components/Link"
import useMediaQuery from "@/hooks/useMediaQuery"
import { SelectedPage } from "@/types/types"
import { Link as RouterLink } from "react-router-dom"

type Props = {
  isTopofPage: boolean
  selectedPage: SelectedPage
  setSelectedPage: (value: SelectedPage) => void
}

const Navbar = ({
  isTopofPage,
  selectedPage,
  setSelectedPage,
}: Props) => {
  const [isMenuToggled, setIsMenuToggled] = useState<boolean>(false)

  const isAboveMediumScreens = useMediaQuery("(min-width: 1060px)")

  const navLinks = [
    "Home",
    "Schedule",
    "Division",
    "Rosters",
    "Contact Us",
  ] as const

  return (
    <nav className="font-sans">
      {/* NAVBAR */}
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ease-out ${
          isTopofPage
            ? "bg-transparent py-4"
            : "border-b border-slate-800/60 bg-slate-950/85 py-2 backdrop-blur-xl shadow-xl"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8">

            {/* LOGO */}
            <div className="flex shrink-0 items-center">
              <RouterLink
                to="/"
                onClick={() => setSelectedPage(SelectedPage.Home)}
                className="group flex cursor-pointer items-center transition-transform active:scale-95"
              >
                <img
                  alt="logo"
                  src={Logo}
                  className="
                    h-29
                    w-auto
                    object-contain
                    transition-transform
                    duration-200
                    group-hover:scale-105
                  "
                />
              </RouterLink>
            </div>
            {/* DESKTOP NAVIGATION */}
            {isAboveMediumScreens ? (
              <div className="flex flex-1 items-center justify-between">

                {/* NAV LINKS */}
                <div className="mx-auto flex items-center gap-1 rounded-full border border-slate-800/90 bg-slate-900/80 px-3 py-2 shadow-inner backdrop-blur-md">
                  {navLinks.map((page) => (
                    <Link
                      key={page}
                      page={page}
                      setSelectedPage={setSelectedPage}
                    />
                  ))}
                </div>

                {/* AUTH BUTTONS */}
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    className="
                      cursor-pointer
                      text-xs
                      font-bold
                      uppercase
                      tracking-wider
                      text-slate-300
                      transition-colors
                      hover:text-white
                    "
                  >
                    Sign In
                  </button>

                  <div className="transition-transform duration-200 hover:scale-105 active:scale-95">
                    <ActionButton setSelectedPage={setSelectedPage}>
                      Register
                    </ActionButton>
                  </div>
                </div>
              </div>
            ) : (

              /* MOBILE MENU BUTTON */
              <button
                type="button"
                className="
                  flex
                  h-12
                  w-12
                  cursor-pointer
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-slate-800
                  bg-slate-900
                  text-slate-200
                  transition
                  hover:bg-slate-800
                  hover:text-white
                  active:scale-95
                "
                onClick={() => setIsMenuToggled(!isMenuToggled)}
                aria-label="Toggle Menu"
              >
                <Bars3Icon className="h-7 w-7" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {!isAboveMediumScreens && (
        <>
          {/* BACKDROP */}
          <div
            onClick={() => setIsMenuToggled(false)}
            className={`
              fixed
              inset-0
              z-50
              bg-slate-950/80
              backdrop-blur-md
              transition-opacity
              duration-300
              ${
                isMenuToggled
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0"
              }
            `}
          />

          {/* SLIDE-OUT MENU */}
          <aside
            className={`
              fixed
              inset-y-0
              right-0
              z-50
              flex
              w-full
              max-w-xs
              flex-col
              border-l
              border-slate-800/80
              bg-slate-950
              px-6
              py-6
              text-white
              shadow-2xl
              transition-transform
              duration-300
              ease-in-out
              ${
                isMenuToggled
                  ? "translate-x-0"
                  : "translate-x-full"
              }
            `}
          >

            {/* MOBILE MENU HEADER */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-6">
              <img
                alt="logo"
                src={Logo}
                className="h-14 w-auto object-contain"
              />

              <button
                type="button"
                onClick={() => setIsMenuToggled(false)}
                className="
                  cursor-pointer
                  rounded-xl
                  border
                  border-slate-800
                  p-2.5
                  text-slate-400
                  transition
                  hover:bg-slate-900
                  hover:text-white
                "
                aria-label="Close menu"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            {/* MOBILE LINKS */}
            <div className="flex flex-1 flex-col gap-3 py-8">
              {navLinks.map((page) => (
                <div
                  key={page}
                  onClick={() => setIsMenuToggled(false)}
                  className="w-full"
                >
                  <Link
                    page={page}
                    selectedPage={selectedPage}
                    setSelectedPage={setSelectedPage}
                  />
                </div>
              ))}
            </div>

            {/* MOBILE AUTH */}
            <div className="flex flex-col gap-3 border-t border-slate-800/80 pt-6">
              <button
                type="button"
                className="
                  w-full
                  cursor-pointer
                  rounded-xl
                  border
                  border-slate-800
                  bg-slate-900
                  py-3.5
                  text-center
                  text-xs
                  font-bold
                  uppercase
                  tracking-wider
                  text-slate-200
                  transition
                  hover:bg-slate-800
                  hover:text-white
                "
              >
                Sign In
              </button>

              <div
                onClick={() => setIsMenuToggled(false)}
                className="w-full"
              >
                <ActionButton setSelectedPage={setSelectedPage}>
                  Register
                </ActionButton>
              </div>
            </div>
          </aside>
        </>
      )}
    </nav>
  )
}

export default Navbar