import { StyleSheet, Text, View } from "react-native"

type OrderSummary = {
  id: string
  title: string
  status: string
  items: number
}

export default function OrderItem({ orders }: { orders: OrderSummary[] }) {
  if (!orders?.length) {
    return <Text style={localStyles.empty}>Geen bestellingen gevonden.</Text>
  }

  return (
    <View style={localStyles.list}>
      {orders.map((order) => (
        <View key={order.id} style={localStyles.row}>
          <Text style={localStyles.title}>{order.title}</Text>
          <Text style={localStyles.meta}>
            {order.items} items · {order.status}
          </Text>
        </View>
      ))}
    </View>
  )
}

const localStyles = StyleSheet.create({
  container: {
    margin: 16,
    backgroundColor: "#fff",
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
  row: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  list: {
    width: "100%",
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  meta: {
    fontSize: 14,
    color: "#4B5563",
  },
  empty: {
    fontSize: 14,
    color: "#4B5563",
  },
})
