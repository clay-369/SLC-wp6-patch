import {
  View,
  StyleSheet,
  ActivityIndicator,
  Text,
  ScrollView,
} from "react-native"
import BackButton from "@/components/ui/productDetail/BackButton"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useLocalSearchParams, useRouter } from "expo-router"
import useProduct from "@/hooks/useProducts"
import ProductAddButton from "@/components/ui/productAdd/ProductAddButton"
import useDeleteProduct from "@/hooks/useDeleteProduct"
import { useEffect, useState } from "react"
import ProductAddMedia from "@/components/ui/productAdd/ProductAddMedia"
import ProductAddForm from "@/components/ui/productAdd/ProductAddForm"
import useChangeProduct from "@/hooks/useChangeProduct"
import Toast from "@/components/ui/toast"

type Product = {
  name: string
  description: string
  stock: number
  delivery_radius: number
  package_items: any
  images: string[]
}

type message = {
  success: boolean
  message: string
}

export default function ProductDetailPage() {
  const params = useLocalSearchParams() as Record<string, any>
  const router = useRouter()
  const id = params?.id ? String(params.id) : undefined
  const { product, loading, error } = useProduct(id)
  const handleDeleteProduct = async () => {
    try {
      const result = await useDeleteProduct(id)
      setMessage(result)
    } catch (error) {
      console.error("Fout bij verwijderen van het product:", error)
      setMessage({
        success: false,
        message: "Er ging iets mis bij het verwijderen van het product",
      })
    }
  }
  const handleChangeProduct = async () => {
    try {
      const result = await useChangeProduct(id, {
        name: localProduct?.name ?? "",
        description: localProduct?.description ?? "",
        stock: localProduct?.stock ?? 0,
        delivery_radius: localProduct?.delivery_radius ?? 0,
        package_items: localProduct?.package_items ?? [],
        images: localProduct?.images ?? [],
      })
      setMessage(result)
    } catch (error) {
      console.error("Fout bij veranderen van het product:", error)
    } finally {
    }
  }
  const [localProduct, setLocalProduct] = useState<Product>({
    name: "",
    description: product?.description ?? "",
    stock: product?.voorraad ?? 0,
    delivery_radius: product?.bezorgradius ?? 0,
    package_items: product?.pakketinfo ?? [],
    images: product?.images ?? [],
  })

  const [message, setMessage] = useState<message>({
    success: false,
    message: "",
  })

  useEffect(() => {
    if (product) {
      setLocalProduct({
        name: product.name ?? "",
        description: product.description ?? "",
        stock: product.voorraad ?? 0,
        delivery_radius: product.bezorgradius ?? 0,
        package_items: product.pakketinfo ?? [],
        images: product.images,
      })
    }
  }, [product])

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
        {loading && (
          <ActivityIndicator
            size="large"
            color="#F59E0B"
            style={{ marginTop: 20 }}
          />
        )}
        {error && <Text style={{ color: "red", marginTop: 12 }}>{error}</Text>}

        {product && (
          <View style={styles.centerContainer}>
            <BackButton
              onPress={() => {
                router.back()
              }}
            />
            <View style={styles.contentRow}>
              <ProductAddForm
                title="Verander Pakket"
                description="Wijzig de informatie van het pakket"
                initialValues={localProduct}
                onChange={(newValues) => setLocalProduct(newValues)}
              />
              <View style={{ width: "50%" }}>
                <ProductAddMedia
                  images={localProduct?.images ?? []}
                  onChange={(patch) =>
                    setLocalProduct((prev) => ({ ...prev, ...patch }))
                  }
                />{" "}
                <ProductAddButton
                  onToggle={handleChangeProduct}
                  text="Verander product"
                />
                <ProductAddButton
                  onToggle={handleDeleteProduct}
                  text="Verwijder product"
                />
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </ProtectedRoute>
  )
}

const styles = StyleSheet.create({
  pageContent: {
    alignItems: "center",
    paddingVertical: 40,
  },
  page: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  centerContainer: {
    width: "100%",
    maxWidth: 1100,
    paddingHorizontal: 32,
    paddingVertical: 40,
  },
  contentRow: {
    flexDirection: "row",
    gap: 64,
    width: "100%",
    alignItems: "flex-start",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 20,
    paddingVertical: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
})
