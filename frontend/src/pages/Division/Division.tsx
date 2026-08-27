import { useState } from "react"

import { Card } from "@/components/ui/card"

import ConferenceTabs from "./components/ConferenceTabs"
import DivisionTabs from "./components/DivisionTabs"
import StandingsTable from "./components/StandingsTable"
import { useDivisions } from "./hooks/useDivisions"

export default function Division() {
  const { divisions, loading, error } = useDivisions()

  const [activeConference, setActiveConference] = useState("NFC")
  const [activeDivision, setActiveDivision] = useState("North")

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-200 px-4 pt-24">
        <p className="text-center">
          Loading standings...
        </p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gray-200 px-4 pt-24">
        <p className="text-center">
          {error}
        </p>
      </main>
    )
  }

  const conferenceDivisions = divisions.filter(
    (division) =>
      division.conference === activeConference
  )

  const divisionNames = conferenceDivisions.map(
    (division) => division.region
  )

  const selectedDivision = conferenceDivisions.find(
    (division) =>
      division.region === activeDivision
  )

  return (
    <main className="min-h-screen bg-gray-200 px-4 pt-24 pb-12">
      <div className="mx-auto w-full max-w-5xl min-h-[500px] p-10">

        {/* Page heading */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">
            Division Standings
          </h1>

          <p className="mt-2 text-gray-600">
            View NFL standings by conference and division.
          </p>
        </div>

        {/* Main card */}
        <Card className="overflow-hidden bg-white shadow-lg">

         <ConferenceTabs
            activeConference={activeConference}
            onConferenceChange={setActiveConference}
          />

          <DivisionTabs
            divisions={divisionNames}
            activeDivision={activeDivision}
            onDivisionChange={setActiveDivision}
          />

          <div className="p-6">

            {selectedDivision && (
              <>
                <h2 className="mb-5 text-center text-xl font-bold">
                  {activeConference} {activeDivision}
                </h2>

                <StandingsTable
                  teams={selectedDivision.teams}
                />
              </>
            )}

          </div>

        </Card>

      </div>
    </main>
  )
}