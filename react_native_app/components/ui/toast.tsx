import { View, Text, StyleSheet } from "react-native"
type ToastProps = {
  message: string
  duration?: number
  success: boolean
}
export default function Toast({ message, success }: ToastProps) {
  return (
    <>
      <View style={styles.card}>
        <Text style={{ color: success ? "green" : "red" }}>{message}</Text>
      </View>
    </>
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
