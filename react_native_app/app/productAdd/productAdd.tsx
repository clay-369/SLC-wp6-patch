import { View, StyleSheet, ScrollView } from "react-native"
import ProductAddMedia from "@/components/ui/productAdd/ProductAddMedia"
import ProductAddForm from "@/components/ui/productAdd/ProductAddForm"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useState } from "react"
import ProductAddButton from "@/components/ui/productAdd/ProductAddButton"
import useAddProduct from "@/hooks/useAddProduct"
import Toast from "@/components/ui/toast"
import { useAuth } from "@/contexts/AuthContext"
import BackButton from "@/components/ui/productDetail/BackButton"
import { useLocalSearchParams, useRouter } from "expo-router"

type Product = {
  name: string
  description: string
  stock: number
  delivery_radius: number
  package_items: string[]
  images: File[]
}

type message = {
  success: boolean
  message: string
}

export default function ProductAddPage() {
  const [product, setProduct] = useState<Product>({
    name: "",
    description: "",
    stock: 0,
    delivery_radius: 0,
    package_items: [],
    images: [],
  })

  const [message, setMessage] = useState<message>({
    success: false,
    message: "",
  })
  const { user, isAdmin } = useAuth()
  const router = useRouter()

  const handleAddProduct = async () => {
    try {
      console.log("Product to add:", product)
      if (!isAdmin) {
        setMessage({
          success: false,
          message: "Je hebt geen toestemming om een product toe te voegen",
        })
        return
      }
      const result = await useAddProduct(product, user?.foodbank_id)
      setMessage(result)
    } catch (error) {
      console.error("Fout bij toevoegen van het product:", error)
      setMessage({
        success: false,
        message: "Er ging iets mis bij het toevoegen van het product",
      })
    }
  }

  return (
    <ProtectedRoute requireAdmin={true}>
      <ScrollView
        style={styles.page}
        contentContainerStyle={styles.pageContent}
        bounces={true}
      >
        {message.message !== "" && (
          <Toast message={message.message} success={message.success} />
        )}
        <View style={styles.centerContainer}>
          <BackButton
            onPress={() => {
              router.back()
            }}
          />
          <View style={styles.contentRow}>
            <ProductAddForm
              title="Nieuw Pakket"
              description="Vul de informatie in voor het pakket dat je wilt toevoegen"
              initialValues={product}
              onChange={(newValues) =>
                setProduct((prev) => ({ ...prev, ...newValues }))
              }
            />
            <View style={{ width: "50%" }}>
              <ProductAddMedia
                images={product.images}
                onChange={(patch) =>
                  setProduct((prev) => ({ ...prev, ...patch }))
                }
              />
              <ProductAddButton
                onToggle={handleAddProduct}
                text="Pakket toevoegen"
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </ProtectedRoute>
  )
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  pageContent: {
    alignItems: "center",
    paddingVertical: 40,
  },
  centerContainer: {
    width: "100%",
    maxWidth: 1100,
    paddingHorizontal: 32,
  },
  contentRow: {
    flexDirection: "row",
    gap: 64,
    width: "100%",
    alignItems: "flex-start",
  },
})
