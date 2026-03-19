import { StyleSheet, Text, useWindowDimensions } from "react-native"

export default function Title({ text }: { text: string }) {
  const { width } = useWindowDimensions()
  const fontSize = width <= 600 ? 22 : 38
  return <Text style={[localStyles.title, { fontSize }]}>{text}</Text>
}

const localStyles = StyleSheet.create({
  container: {
    flexDirection: "column",
    width: 400,
    color: "#002048",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1F2937",
  },
})
