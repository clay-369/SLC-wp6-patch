import { useAuth } from '@/contexts/AuthContext';

export default async function useLoginUser(email: string, password: string, login?: (user: any) => void) {
  try {
    const response = await fetch("http://localhost:8000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    })

    const data = await response.json()

    if (data.success) {
      // Sla gebruiker data op in localStorage/AsyncStorage
      if (data.user) {
        // Voor web: localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem("user", JSON.stringify(data.user))
        }
        if (login) {
          login(data.user);
        }
      }
      return { success: true, message: data.message, user: data.user }
    } else {
      return { success: false, message: data.message }
    }
  } catch (error) {
    console.error("Login error:", error)
    return {
      success: false,
      message: "Er ging iets mis bij het inloggen",
    }
  }
}
