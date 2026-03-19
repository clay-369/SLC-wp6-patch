import BackButton from "@/components/ui/productDetail/BackButton"
import Accordian from "@/components/ui/profile/accordian"
import ActionItem from "@/components/ui/profile/items/actionItem"
import LocationItem from "@/components/ui/profile/items/locationItem"
import OrderItem from "@/components/ui/profile/items/orderItems"
import PersonalItem from "@/components/ui/profile/items/personalItem"
import ProfileInfo from "@/components/ui/profile/ProfileInfo"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useAuth } from "@/contexts/AuthContext"
import { useEffect, useMemo, useState } from "react"
import { ActivityIndicator, StyleSheet, Text, View } from "react-native"
import { router } from "expo-router"

const API_URL = "http://127.0.0.1:8000"

type ProfileData = {
  first_name: string
  last_name: string
  username: string
  email: string
  avatar_url?: string | null
}

type AddressData = {
  street: string
  city: string
  house_number: string
  post_code: string
}

type OrderSummary = {
  id: string
  title: string
  status: string
  items: number
}

export default function Profile() {
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [address, setAddress] = useState<AddressData | null>(null)
  const [orders, setOrders] = useState<OrderSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingAddress, setSavingAddress] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { logout, user, isAdmin } = useAuth()

  const handleLogout = () => {
    logout()
    router.replace("/login")
  }

  useEffect(() => {
    const load = async () => {
      if (!user?.email) {
        setError("Niet ingelogd")
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        const headers = {
          "X-User-Email": user.email,
        }

        const [profileRes, addressRes, ordersRes] = await Promise.all([
          fetch(`${API_URL}/api/profile/me`, { headers }),
          fetch(`${API_URL}/api/profile/address`, { headers }),
          fetch(`${API_URL}/api/profile/orders`, { headers }),
        ])

        if (!profileRes.ok || !addressRes.ok || !ordersRes.ok) {
          throw new Error("Kon profielgegevens niet laden")
        }

        const [profileJson, addressJson, ordersJson] = await Promise.all([
          profileRes.json(),
          addressRes.json(),
          ordersRes.json(),
        ])

        setProfile(profileJson)
        setAddress(addressJson)
        setOrders(Array.isArray(ordersJson) ? ordersJson : [])
        setError(null)
      } catch (err: any) {
        setError(err.message ?? "Er ging iets mis")
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [user])

  const mainImage = useMemo(
    () =>
      profile?.avatar_url ||
      "https://via.placeholder.com/150x150.png?text=Profiel",
    [profile],
  )

  const handleProfileChange = (key: keyof ProfileData, value: string) => {
    setProfile((prev) => (prev ? { ...prev, [key]: value } : prev))
  }

  const handleAddressChange = (key: keyof AddressData, value: string) => {
    setAddress((prev) => (prev ? { ...prev, [key]: value } : prev))
  }

  const saveProfile = async () => {
    if (!profile || !user?.email) return
    try {
      setSavingProfile(true)
      setError(null)
      const res = await fetch(`${API_URL}/api/profile/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-User-Email": user.email,
        },
        body: JSON.stringify(profile),
      })
      if (!res.ok) throw new Error("Opslaan van profiel mislukt")
      const data = await res.json()
      setProfile(data)
    } catch (err: any) {
      setError(err.message ?? "Er ging iets mis bij opslaan")
    } finally {
      setSavingProfile(false)
    }
  }

  const saveAddress = async () => {
    if (!address || !user?.email) return
    try {
      setSavingAddress(true)
      setError(null)
      const res = await fetch(`${API_URL}/api/profile/address`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-User-Email": user.email,
        },
        body: JSON.stringify(address),
      })
      if (!res.ok) throw new Error("Opslaan van adres mislukt")
      const data = await res.json()
      setAddress(data)
    } catch (err: any) {
      setError(err.message ?? "Er ging iets mis bij opslaan")
    } finally {
      setSavingAddress(false)
    }
  }

  const items = [
    {
      title: "Persoonlijke Gegevens",
      body: profile ? (
        <PersonalItem
          values={{
            first_name: profile.first_name,
            last_name: profile.last_name,
            email: profile.email,
            username: profile.username,
          }}
          onChange={handleProfileChange}
          onSubmit={saveProfile}
          saving={savingProfile}
        />
      ) : null,
    },
    {
      title: "Locatie instellingen",
      body: address ? (
        <LocationItem
          values={{
            street: address.street,
            city: address.city,
            house_number: address.house_number,
            post_code: address.post_code,
          }}
          onChange={handleAddressChange}
          onSubmit={saveAddress}
          saving={savingAddress}
        />
      ) : null,
    },
  ]
  if (!isAdmin) {
    items.push({
      title: "Bestellingen",
      body: <OrderItem orders={orders} />,
    })
  }
  items.push({
    title: "Account acties",
    body: <ActionItem />,
  })

  return (
    <ProtectedRoute>
      <View style={localStyles.page}>
        <View style={localStyles.centerContainer}>
          <Text style={localStyles.productTitle}>Profiel</Text>
          {error && <Text style={localStyles.error}>{error}</Text>}
          {loading ? (
            <ActivityIndicator size="large" color="#F59E0B" />
          ) : (
            <View style={localStyles.contentRow}>
              {profile && (
                <ProfileInfo
                  mainImage={mainImage}
                  firstName={profile.first_name}
                  lastName={profile.last_name}
                  username={profile.username}
                  email={profile.email}
                />
              )}
              <Accordian items={items} />
            </View>
          )}
        </View>
      </View>
    </ProtectedRoute>
  )
}

const localStyles = StyleSheet.create({
  container: {
    margin: 16,
    backgroundColor: "#fff",
  },
  productTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 12,
  },
  error: {
    color: "red",
    marginBottom: 12,
  },
  page: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  centerContainer: {
    width: "100%",
    maxWidth: 1100,
    paddingHorizontal: 32,
    paddingVertical: 40,
  },
  contentRow: {
    flexDirection: "row",
  },
  card: {
    backgroundColor: "#f0f7f7",
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  userInfo: {
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#f0f7f7",
  },
})
