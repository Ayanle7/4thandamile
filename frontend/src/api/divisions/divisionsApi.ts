import api from "@/api/apiClient"

export const getDivisions = async () => {
  try {
    const response = await api.get("/divisions/")
    return response.data
  } catch (error) {
    console.error("Error fetching divisions:", error)
    throw error
  }
}

export const getDivision = async (id: number) => {
  try {
    const response = await api.get(`/divisions/${id}/`)
    return response.data
  } catch (error) {
    console.error("Error fetching division:", error)
    throw error
  }
}

export const getDivisionStandings = async (
  id: number,
  season: number
) => {
  try {
    const response = await api.get(
      `/divisions/${id}/standings/?season=${season}`
    )

    return response.data
  } catch (error) {
    console.error("Error fetching division standings:", error)
    throw error
  }
}