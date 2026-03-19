import { ProductCard } from "@/components/ui/ProductCard"
import { ProductFilter } from "@/components/ui/productFilter"
import { ProductSearchBar } from "@/components/ui/productSearchbar"
import { useProductFilter } from "@/hooks/useProductFilter"
import ProtectedRoute from "@/components/ProtectedRoute"
import CartButton from "@/components/ui/productCartButton"
import { useState } from "react"
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native"
import { useFocusEffect } from "@react-navigation/native"
import { useCallback } from "react"
import { useAuth } from "@/contexts/AuthContext"
const API_URL = "http://127.0.0.1:8000"

type Product = {
  package_id: string
  name: string
  description: string
  stock: number
  delivery_radius: number
  package_items: string[]
  images: string[]
  kind: string[]
  organisations: string[]
  regions: string[]
  foodbank_id?: number
}

export default function ProductsScreen() {
  const [search, setSearch] = useState("")
  const { filters, setFilters, options, loadingOptions, optionsError } =
    useProductFilter()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const { user, isAdmin } = useAuth()

  useFocusEffect(
    useCallback(() => {
      fetchProducts()
    }, [user])
  )

  const fetchProducts = async () => {
    console.log("fetchProducts")
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/api/products`)
      if (!response.ok) throw new Error("Failed to fetch products")
      const data = await response.json()
      let productsData = data
      if (isAdmin && user?.foodbank_id) {
        productsData = productsData.filter(
          (p: any) => Number(p.foodbank_id) === Number(user.foodbank_id)
        )
      }
      setProducts(productsData)
      setError("")
    } catch (err) {
      setError("Kon producten niet laden. Is de backend gestart?" + err)
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const filtered = products.filter(
    (p) =>
      (search.trim() === "" ||
        p.name.toLowerCase().includes(search.toLowerCase())) &&
      (filters.soorten.length === 0 ||
        filters.soorten.some((s) => p.kind.includes(s))) &&
      (filters.organisaties.length === 0 ||
        filters.organisaties.some((o) => p.organisations.includes(o))) &&
      (filters.regio.length === 0 ||
        filters.regio.some((r) => p.regions.includes(r)))
  )

  return (
    <ProtectedRoute>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <ProductSearchBar value={search} onChange={setSearch} />
          </View>
          <ProductFilter
            filters={filters}
            setFilters={setFilters}
            options={options}
            loading={loadingOptions}
            error={optionsError}
          />
          <CartButton />
        </View>

        {loading && (
          <ActivityIndicator
            size="large"
            color="#F59E0B"
            style={{ marginTop: 20 }}
          />
        )}

        {error && <Text style={styles.errorText}>{error}</Text>}
        <Text style={{ color: "black" }}>
          Aantal producten: {products.length}
        </Text>
        <Text style={{ color: "black" }}>Gefilterd: {filtered.length}</Text>

        <View style={styles.grid}>
          {filtered.map((p) => (
            <ProductCard
              key={p.package_id}
              id={p.package_id}
              name={p.name}
              mainImage={
                "http://localhost:8000" + p.images[0] ||
                "https://via.placeholder.com/300x200.png?text=Product"
              }
              images={p.images.slice(1, 4)}
            />
          ))}
        </View>
      </ScrollView>
    </ProtectedRoute>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 12,
    backgroundColor: "#FFFFFF",
    height: "100%",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    width: "100%",
  },
  row: {
    flexDirection: "row",
    gap: 0,
    width: "100%",
    maxWidth: 800,
  },
  errorText: {
    color: "red",
    marginTop: 20,
    textAlign: "center",
    fontSize: 16,
  },
})
