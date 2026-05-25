import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { getDivisions } from "@/api/divisions/divisionApi";
import { Separator } from "@/components/ui/separator";
// ✅ Load all logos dynamically
const teamLogos = import.meta.glob("/src/assets/logos/*.{png,svg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const DivisionAccordion = () => {
  const [activeConference, setActiveConference] = useState<string | null>(null);
  const [activeDivisionIndex, setActiveDivisionIndex] = useState(0);
  const [divisions, setDivisions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch divisions from backend
  useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    try {
      // Make sure token exists before calling API
      //const token = localStorage.getItem("access");
      //if (!token) throw new Error("No access token found. Please log in.");

      const data = await getDivisions();
      setDivisions(data.results);
    } catch (error) {
      console.error("Error loading divisions:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);

  // Transform backend JSON → UI-friendly structure
  const structuredDivisions = divisions.reduce((acc: any, division: any) => {
    const { conference, region, teams } = division;

    if (!acc[conference]) acc[conference] = {};
    acc[conference][region] = teams.map((t: any) => ({
      name: t.name,
      wins: t.wins,
      losses: t.losses,
    }));

    return acc;
  }, {});

  // Loading screen
  if (loading) return <p>Loading divisions...</p>;

  const handleNextDivision = () => {
    if (activeConference) {
      const total = Object.keys(structuredDivisions[activeConference]).length;
      setActiveDivisionIndex((prev) => (prev + 1) % total);
    }
  };

  const handlePrevDivision = () => {
    if (activeConference) {
      const total = Object.keys(structuredDivisions[activeConference]).length;
      setActiveDivisionIndex((prev) => (prev - 1 + total) % total);
    }
  };

  const conferenceLogos = {
    NFC: "/src/assets/logos/NFC.png",
    AFC: "/src/assets/logos/AFC.png",
  };

  const getLogo = (team: string) => {
    const file = Object.keys(teamLogos).find((path) =>
      path.toLowerCase().includes(team.toLowerCase())
    );
    return file ? teamLogos[file] : "";
  };

  return (
    <section className="max-w-6xl mx-auto py-16 px-4 text-center">
      {/* No conference selected */}
      {!activeConference && Object.keys(structuredDivisions).length > 0 && (
        <div className="flex flex-col md:flex-row justify-center gap-8">
          {Object.keys(structuredDivisions).map((conference) => (
            <button
              key={conference}
              onClick={() => {
                setActiveConference(conference);
                setActiveDivisionIndex(0);
              }}
              className="w-full md:w-1/2 bg-gray-100 hover:bg-gray-200 text-3xl font-bold py-20 rounded-2xl shadow-md transition"
            >
              <div className="flex flex-col items-center gap-2">
                <img
                  src={conferenceLogos[conference]}
                  alt={conference}
                  className="w-20 h-20 object-contain"
                />
                <span>{conference}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Conference view */}
      {activeConference && (
        <div className="relative bg-white rounded-3xl shadow-xl p-8 max-w-3xl mx-auto transition-all duration-500">
          {/* Back Button */}
          <button
            onClick={() => setActiveConference(null)}
            className="absolute top-4 left-4 text-gray-500 hover:text-gray-700 flex items-center gap-1"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          {/* Division content */}
          <div className="mt-8">
            <h2 className="text-4xl font-extrabold mb-6 text-blue-600">
              {activeConference}{" "}
              {Object.keys(structuredDivisions[activeConference])[activeDivisionIndex]}
            </h2>

            <ul className="grid grid-cols-1 gap-4 text-lg text-gray-700">
            {Object.values(structuredDivisions[activeConference])[activeDivisionIndex].map(
              (team: any, index: number, arr: any[]) => (
                <div key={team.name}>
                <li className="flex items-center gap-4 bg-gray-100 rounded-lg py-3 px-4 shadow hover:shadow-lg transition">

                  <img
                    src={getLogo(team.name)}
                    alt={team.name}
                    className="w-10 h-10 object-contain"
                  />
                    
                  <span className="font-medium">
                    {team.name}
                  </span>

                  <Separator orientation="vertical" className="h-6" />

                  <span className="text-muted-foreground text-sm">
                    {team.wins}W
                    </span>
                    
                   <Separator orientation="vertical" className="h-6" />
                  
                  <span className="text-muted-foreground text-sm">
                    {team.losses}L
                  </span>


                </li>

                  {/* Separator BETWEEN items, not after the last */}
                  
                </div>
              )
            )}
          </ul>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-between items-center mt-10">
            <button
              onClick={handlePrevDivision}
              className="p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <span className="text-gray-500 font-semibold">
              {activeDivisionIndex + 1} / {Object.keys(structuredDivisions[activeConference]).length}
            </span>
            <button
              onClick={handleNextDivision}
              className="p-3 rounded-full bg-gray-200 hover:bg-gray-300 transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default DivisionAccordion;