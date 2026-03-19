import { AntDesign } from "@expo/vector-icons"
import React, { ReactNode, useState } from "react"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

export default function AccordianItem({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  const [isItemOpen, setisItemOpen] = useState(false)
  const toggleItem = () => {
    setisItemOpen(!isItemOpen)
  }

  return (
    <View>
      <TouchableOpacity onPress={toggleItem} style={localStyles.card}>
        <View>
          <Text
            style={
              isItemOpen ? localStyles.cardHeaderOpen : localStyles.cardHeader
            }
          >
            {title}
          </Text>
          {isItemOpen && <View style={localStyles.tabIndicator} />}
        </View>
        <View>
          <AntDesign
            name={isItemOpen ? "up" : "down"}
            size={24}
            color="black"
          />
        </View>
      </TouchableOpacity>
      {isItemOpen && <View style={localStyles.body}>{children}</View>}
    </View>
  )
}

const localStyles = StyleSheet.create({
  card: {
    backgroundColor: "#f0f7f7",
    flexDirection: "row",
    justifyContent: "space-between",
    alignContent: "center",
    padding: 10,
  },
  cardHeaderOpen: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#F59E0B",
    fontSize: 16,
    fontWeight: "500",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: 16,
    fontWeight: "500",
  },
  userInfo: {
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#f0f7f7",
  },
  tabIndicator: {
    height: 2,
    width: "100%",
    backgroundColor: "#F59E0B",
    marginTop: 4,
    borderRadius: 1,
  },
  body: {
    padding: 10,
    alignItems: "center",
  },
})
