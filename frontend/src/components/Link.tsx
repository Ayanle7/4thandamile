import { Link as RouterLink, useLocation } from "react-router-dom"
import { SelectedPage } from "@/types/types"

type Props = {
  page: SelectedPage
  setSelectedPage: (value: SelectedPage) => void
}

const Link = ({ page, setSelectedPage }: Props) => {
  const location = useLocation()

  const routes: Record<SelectedPage, string> = {
    Home: "/",
    Schedule: "/schedule",
    Division: "/division",
    Rosters: "/rosters",
    "Contact Us": "/contact",
  }

  const path = routes[page]

  const isSelected =
    page === "Rosters"
      ? location.pathname === "/rosters" ||
        location.pathname.startsWith("/teams/")
      : location.pathname === path



  return (
    <RouterLink
      to={path}
      onClick={() => setSelectedPage(page)}
      className={`
        cursor-pointer
        rounded-lg
        px-5
        py-3
        text-xs
        font-bold
        uppercase
        tracking-wider
        transition-all
        duration-200
        ${
          isSelected
            ? "bg-white text-slate-950 shadow-sm"
            : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }
      `}
    >
      {page}
    </RouterLink>
  )
}

export default Link