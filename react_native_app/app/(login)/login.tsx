import HrInput from "@/components/ui/HrInput"
import Title from "@/components/ui/Title"
import useLoginUser from "@/hooks/useLoginUser"
import HrButton from "@/components/ui/HrButton"
import { Redirect } from "expo-router"
import { useState } from "react"
import { StyleSheet, Text, View } from "react-native"
import { useAuth } from "@/contexts/AuthContext"

let globalStyles = require("@/units/stylesheet")
export default function Login() {
  // Initialize the state
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loggedIn, setLoggedIn] = useState({ message: "", success: false })
  const [navigateRegister, setNavigateRegister] = useState(false)
  const { login } = useAuth()

  const handleLogin = async () => {
    const result = await useLoginUser(email, password, login)
    setLoggedIn(result)
  }

  if (loggedIn.success) {
    return <Redirect href="/products" />
  }

  if (navigateRegister) {
    return <Redirect href="/register" />
  }

  const getInputValue = (inputType: string, inputValue: string) => {
    if (inputType === "email") {
      setEmail(inputValue)
      return
    } else if (inputType === "password") {
      setPassword(inputValue)
      return
    }
  }

  return (
    <View
      style={[
        globalStyles.container,
        globalStyles.mainbackground,
        localStyles.container,
      ]}
    >
      <Title text="Inloggen" />
      {loggedIn.success === false && (
        <Text style={[globalStyles.errorText]}>{loggedIn.message}</Text>
      )}
      <HrInput
        title="Email"
        options={{
          value: email,
          onChangeText: (value) => setEmail(value),
        }}
      />
      <HrInput
        title="Wachtwoord"
        options={{
          value: password,
          onChangeText: (value) => setPassword(value),
          secureTextEntry: true,
        }}
      />
      <HrButton
        text="Inloggen"
        style={localStyles.button}
        onToggle={handleLogin}
      />
    </View>
  )
}

const localStyles = StyleSheet.create({
  container: {
    flexDirection: "column",
    gap: 50,
  },
  button: {
    margin: 0,
  },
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
    color: "#d30f4c",
  },
  buttonContainer: {
    flexDirection: "column",
    gap: 5,
  },
})
