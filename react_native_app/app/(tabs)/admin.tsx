import { useEffect, useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useAuth } from "@/contexts/AuthContext"

let globalStyles = require("@/units/stylesheet")

type PendingUser = {
  pending_id: number
  first_name: string
  last_name: string
  email: string
  street: string
  house_number: string
  zipcode: string
  city: string
  phone: string
  foodbank_id: number
}

export default function Admin() {
  const [pendingUsers, setPendingUsers] = useState<PendingUser[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  const fetchPendingUsers = async () => {
    if (!user?.foodbank_id) {
      setLoading(false)
      return
    }

    try {
      const response = await fetch(
        `http://localhost:8000/api/auth/admin/pending-users/${user.foodbank_id}`
      )
      const data = await response.json()
      if (data.success) {
        setPendingUsers(data.pending_users)
      }
    } catch (error) {
      console.error("Error fetching pending users:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      fetchPendingUsers()
    }
  }, [user])

  const handleApprove = async (pendingId: number) => {
    try {
      const response = await fetch(
        `http://localhost:8000/api/auth/admin/approve/${pendingId}`,
        { method: "POST" }
      )
      const data = await response.json()
      if (data.success) {
        Alert.alert("Succes", "User goedgekeurd!")
        fetchPendingUsers()
      }
    } catch (error) {
      Alert.alert("Error", "Er ging iets mis")
    }
  }

  const handleReject = async (pendingId: number) => {
    try {
      const response = await fetch(
        `http://localhost:8000/api/auth/admin/reject/${pendingId}`,
        { method: "POST" }
      )
      const data = await response.json()
      if (data.success) {
        Alert.alert("Succes", "User afgewezen")
        fetchPendingUsers()
      }
    } catch (error) {
      Alert.alert("Error", "Er ging iets mis")
    }
  }

  if (loading) {
    return (
      <ProtectedRoute requireAdmin={true}>
        <View style={[globalStyles.container, styles.container]}>
          <Text>Laden...</Text>
        </View>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute requireAdmin={true}>
      <ScrollView 
        style={globalStyles.mainbackground}
        contentContainerStyle={styles.scrollContainer}
      >
        <View style={styles.container}>
          <Text style={styles.title}>Wachtende Registraties</Text>

          {pendingUsers.length === 0 ? (
            <Text style={styles.emptyText}>Geen wachtende registraties</Text>
          ) : (
            pendingUsers.map((user) => (
              <View key={user.pending_id} style={styles.userCard}>
                <Text style={styles.userName}>
                  {user.first_name} {user.last_name}
                </Text>
                <Text style={styles.userInfo}>Email: {user.email}</Text>
                <Text style={styles.userInfo}>Telefoon: {user.phone}</Text>
                <Text style={styles.userInfo}>
                  Adres: {user.street} {user.house_number}, {user.zipcode}{" "}
                  {user.city}
                </Text>

                <View style={styles.buttonContainer}>
                  <TouchableOpacity
                    style={[styles.button, styles.approveButton]}
                    onPress={() => handleApprove(user.pending_id)}
                  >
                    <Text style={styles.buttonText}>Goedkeuren</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.button, styles.rejectButton]}
                    onPress={() => handleReject(user.pending_id)}
                  >
                    <Text style={styles.buttonText}>Afkeuren</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </ProtectedRoute>
  )
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginTop: 40,
  },
  userCard: {
    backgroundColor: "#f5f5f5",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  userName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  userInfo: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 15,
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  approveButton: {
    backgroundColor: "#4CAF50",
  },
  rejectButton: {
    backgroundColor: "#f44336",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
})
