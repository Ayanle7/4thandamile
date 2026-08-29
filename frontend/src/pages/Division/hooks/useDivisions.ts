import { useEffect, useState } from "react"

import { getDivisions } from "@/api/divisions/divisionsApi"
import { Division } from "@/types/division"

export function useDivisions() {
  const [divisions, setDivisions] = useState<Division[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDivisions = async () => {
      try {
        setLoading(true)
        setError(null)

        const data = await getDivisions()

        setDivisions(data.results)
      } catch (error) {
        console.error("Failed to load divisions:", error)
        setError("Failed to load division standings.")
      } finally {
        setLoading(false)
      }
    }

    fetchDivisions()
  }, [])

  return {
    divisions,
    loading,
    error,
  }
}