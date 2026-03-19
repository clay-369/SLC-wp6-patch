// app/(tabs)/index.tsx // ChatGPT Placeholder Fix
import HrButton from "@/components/ui/HrButton"
import Title from "@/components/ui/Title"
import { Redirect } from "expo-router"
import { useState } from "react"
import { ScrollView, StyleSheet, Text, View } from "react-native"
let globalStyles = require("@/units/stylesheet")

export default function HomeScreen() {
  const [navigateLogin, setNavigateLogin] = useState(false)
  const [navigateRegister, setNavigateRegister] = useState(false)

  function navigate() {
    return true
  }

  if (navigateLogin) {
    return <Redirect href="/login" />
  }

  if (navigateRegister) {
    return <Redirect href="/register" />
  }

  return (
    <ScrollView
      contentContainerStyle={[
        globalStyles.container,
        globalStyles.mainbackground,
        localStyles.container,
      ]}
    >
      <Title text="Welkom op BestOnline!" />
      <Text style={localStyles.text}>
        Dit project van BestOnline helpt consumenten van voedselbanken om zonder
        schaamte hun voedsel te bestellen. Het systeem maakt online bestellen
        mogelijk en geeft, als bezorgen niet kan, de optie om pakketten privé op
        te halen, zodat angst om door bekenden gezien te worden wordt
        verminderd.
      </Text>
      <View style={localStyles.buttonContainer}>
        <HrButton
          text="Inloggen"
          onToggle={navigate}
          response={setNavigateLogin}
        />
        <HrButton
          text="Registreren"
          onToggle={navigate}
          response={setNavigateRegister}
        />
      </View>
    </ScrollView>
  )
}

const localStyles = StyleSheet.create({
  logo: {
    width: 150,
    height: 150,
  },
  container: {
    flexDirection: "column",
    alignItems: "center",
    gap: 20,
  },
  text: {
    textAlign: "center",
    marginHorizontal: 20,
    width: "40%",
    fontSize: 16,
    fontWeight: "bold",
    color: "black",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 10,
  },
})
