import React from "react"
import { ScrollView, StyleSheet } from "react-native"
import AccordianList from "./accordianList"

export default function Accordian({ items }: { items: any }) {
  return (
    <ScrollView style={localStyles.container}>
      <AccordianList items={items} />
    </ScrollView>
  )
}

const localStyles = StyleSheet.create({
  container: {
    width: "50%",
    maxWidth: 480,
    aspectRatio: 1,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
  },
})
