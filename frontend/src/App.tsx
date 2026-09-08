import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";

import Home from "@/pages/index";
import Login from "@/pages/Login";
import Schedule from "@/pages/Schedule/Schedule";
import Division from "@/pages/Division/Division";
import Player from "@/pages/Players/Player";
import Team from "@/pages/Teams/Team";
import Game from "@/pages/Game/Game";
import Roster from "@/pages/Rosters/Roster";

import { SelectedPage } from "@/types/types";

export default function App() {
  const [selectedPage, setSelectedPage] = useState<SelectedPage>(
    SelectedPage.Home
  );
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
    <Router>
      <Navbar
        isTopOfPage={isTopOfPage}
        selectedPage={selectedPage}
        setSelectedPage={setSelectedPage}
      />

      <Routes>
        <Route
          path="/"
          element={<Home setSelectedPage={setSelectedPage} />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/division" element={<Division />} />
        <Route path="/players" element={<Player />} />
        <Route path="/teams/:teamAbbreviation" element={<Team />} />
        <Route path="/games/:gameId" element={<Game />} />
        <Route path="/rosters" element={<Roster />} />
      </Routes>

      <Footer />
    </Router>
  );
}