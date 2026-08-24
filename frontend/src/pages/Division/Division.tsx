import { useState } from "react"

import ConferenceTabs from "./components/ConferenceTabs"
import DivisionTabs from "./components/DivisionTabs"
import StandingsTable from "./components/StandingsTable"
import { useDivisions } from "./hooks/useDivisions"

export default function Division() {
  const { divisions, loading, error } = useDivisions()

  const [activeConference, setActiveConference] = useState("NFC")
  const [activeDivision, setActiveDivision] = useState("North")

  if (loading) {
    return <div>Loading standings...</div>
  }

  if (error) {
    return <div>{error}</div>
  }

  const conferenceDivisions = divisions.filter(
    (division) => division.conference === activeConference
  )

  const divisionNames = conferenceDivisions.map(
    (division) => division.region
  )

  const selectedDivision = conferenceDivisions.find(
    (division) => division.region === activeDivision
  )

  return (
    <main>
      <h1>Division Standings</h1>

      <ConferenceTabs
        activeConference={activeConference}
        onConferenceChange={setActiveConference}
      />

      <DivisionTabs
        divisions={divisionNames}
        activeDivision={activeDivision}
        onDivisionChange={setActiveDivision}
      />

      {selectedDivision && (
        <StandingsTable teams={selectedDivision.teams} />
      )}
    </main>
  )
}