import { useEffect, useState } from "react"

export type Foodbank = {
  foodbank_id: number
  name: string
  city: string
}

export default function useFoodbanks() {
  const [foodbanks, setFoodbanks] = useState<Foodbank[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchFoodbanks = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/auth/foodbanks")
        const data = await response.json()
        
        if (data.success) {
          setFoodbanks(data.foodbanks)
        } else {
          setError("Kon voedselbanken niet laden")
        }
      } catch (error) {
        console.error("Error fetching foodbanks:", error)
        setError("Er ging iets mis bij het laden van voedselbanken")
      } finally {
        setLoading(false)
      }
    }

    fetchFoodbanks()
  }, [])

  return { foodbanks, loading, error }
}
