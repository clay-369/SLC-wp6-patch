import { View, Text, StyleSheet } from "react-native"
import { useRef } from "react"
import ProductTabs from "./ProductTabs"
import AddToCartButton from "./AddToCartButton"
import ProductStock from "./ProductStock"
import { useProductTabs } from "@/hooks/useProductTabs"
import useCart from "@/hooks/useCart"
import ignore from "ignore";

interface ProductInformatioProps {
  product: {
    id: string
    name: string
    description: string
    pakketinfo: string[]
    verzending: string
    voorraad: number
  }
  onFeedback?: (msg: string) => void
}

export default function ProductInformation({
  product,
    onFeedback,
}: ProductInformatioProps) {
  const { activeTab, setActiveTab } = useProductTabs()
  const { addItem } = useCart()
  const timerRef = useRef<any>(null)
  let tabContent = product.description
  //  Creeert een string van alle pakketinformatie
  if (activeTab === "Pakketinformatie")
    tabContent =
      product.pakketinfo.slice(0, -1).join(", ") +
      (product.pakketinfo.length > 1 ? ", " : "") +
      product.pakketinfo[product.pakketinfo.length - 1] +
      "."
  if (activeTab === "Verzending") tabContent = product.verzending
  const handleAddToCart = () => {
    const numericId = Number(product.id)
    if (!Number.isFinite(numericId)) return
    addItem(numericId, 1, {
        onFail: (msg: string) => {
          try {
            if (timerRef.current) clearTimeout(timerRef.current)
            onFeedback?.(msg)
          } catch (e) {

          }
        }
    })
  }

  return (
    <View style={styles.rightCol}>
      <View style={styles.detailsContainer}>
        <Text style={styles.productTitle}>{product.name}</Text>
        <View style={{ height: 8 }} />
        <ProductTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        ></ProductTabs>
        <Text style={styles.textArea}>{tabContent}</Text>
        <ProductStock voorraad={product.voorraad} />
        <AddToCartButton
          disabled={product.voorraad <= 0}
          onPress={handleAddToCart}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  rightCol: {
    flex: 1,
    minWidth: 380,
    maxWidth: 520,
    justifyContent: "flex-start",
  },
  detailsContainer: {
    width: "100%",
    height: "100%",
    paddingTop: 0,
  },
  productTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1F2937",
    marginBottom: 12,
  },
  textArea: {
    width: "100%",
    minHeight: 110,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    fontSize: 16,
    padding: 12,
    color: "#4B5563",
    textAlignVertical: "top",
    marginBottom: 12,
  },
})
