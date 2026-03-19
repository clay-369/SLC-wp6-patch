import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native"
import CartItem from "@/components/ui/cart/CartItem"
import CartSummary from "@/components/ui/cart/CartSummary"
import useCart from "@/hooks/useCart"
import ProtectedRoute from "@/components/ProtectedRoute"
import BackButton from "@/components/ui/productDetail/BackButton"
import { useRouter } from "expo-router"

export default function CartPage() {
  const { items, loading, error, itemCount, removeItem } = useCart()
  const itemLabel = itemCount === 1 ? "pakket" : "pakketten"
  const { width } = useWindowDimensions()
  const isSmall = width < 678
  const router = useRouter()

  if (loading) {
    return (
      <ProtectedRoute>
        <View
          style={[
            styles.page,
            { justifyContent: "center", alignItems: "center" },
          ]}
        >
          <ActivityIndicator size="large" color="#F59E0B" />
        </View>
      </ProtectedRoute>
    )
  }
  return (
    <ProtectedRoute>
      <ScrollView
        style={styles.page}
        contentContainerStyle={[
          styles.pageContent,
          isSmall && styles.pageContentSmall,
        ]}
        bounces={false}
      >
        <View
          style={[
            styles.centerContainer,
            isSmall && styles.centerContainerSmall,
          ]}
        >
          <BackButton
            onPress={() => {
              router.back()
            }}
          />
          <Text
            style={[styles.pageTitle, isSmall && styles.pageTitleSmall]}
            accessibilityRole="header"
            accessibilityLabel="Winkelwagen"
          >
            Winkelwagen
          </Text>
          {error && (
            <Text style={{ color: "red", marginBottom: 8 }}>{error}</Text>
          )}
          <Text
            style={[styles.summaryText, isSmall && styles.summaryTextSmall]}
          >
            {itemCount > 0
              ? `Je hebt ${itemCount} ${itemLabel} in je winkelwagen.`
              : `Je winkelwagen is helemaal leeg`}
          </Text>
          <View
            style={[
              styles.contentRow,
              isSmall && styles.contentRowColumn,
              itemCount === 1 && styles.contentRowSingle,
            ]}
          >
            <View
              style={[
                styles.leftColumn,
                isSmall && styles.leftColumnSmall,
                itemCount === 1 && styles.leftColumnSingle,
              ]}
            >
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  name={item.name}
                  mainImage={item.mainImage}
                  voorraad={item.voorraad}
                  onRemove={() => removeItem(item.id)}
                  variant={itemCount === 1 ? "single" : "list"}
                />
              ))}
            </View>
            {itemCount > 0 && (
              <View
                style={[styles.rightColumn, isSmall && styles.rightColumnSmall]}
              >
                <CartSummary />
              </View>
            )}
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
  pageTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
  },
  summaryText: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 20,
  },
  contentRow: {
    flexDirection: "row",
    gap: 48,
    width: "100%",
    alignItems: "flex-start",
  },
  contentRowSingle: {
    gap: 40,
  },
  leftColumn: {
    flex: 2,
    maxWidth: 520,
  },
  leftColumnSingle: {
    maxWidth: 520,
  },
  rightColumn: {
    flex: 1,
  },
  pageContentSmall: {
    paddingVertical: 16,
  },
  pageTitleSmall: {
    fontSize: 24,
  },
  summaryTextSmall: {
    fontSize: 14,
    marginBottom: 16,
  },
  contentRowColumn: {
    flexDirection: "column",
    gap: 24,
    alignItems: "center",
  },
  leftColumnSmall: {
    maxWidth: "100%",
    flex: undefined,
    width: "100%",
    alignSelf: "center",
  },
  rightColumnSmall: {
    width: "100%",
    maxWidth: 360,
    alignSelf: "center",
    flex: undefined,
  },
  centerContainerSmall: {
    paddingHorizontal: 16,
  },
})
