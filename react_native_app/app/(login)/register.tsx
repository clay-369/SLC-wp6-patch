import HrButton from "@/components/ui/HrButton"
import HrInput from "@/components/ui/HrInput"
import Title from "@/components/ui/Title"
import useRegisterUser from "@/hooks/useRegisterUser"
import useFoodbanks from "@/hooks/useFoodbanks"
import { router } from "expo-router"
import { useState } from "react"
import { ScrollView, StyleSheet, Text, View } from "react-native"
import { Picker } from "@react-native-picker/picker"

let globalStyles = require("@/units/stylesheet")

export default function Register() {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [street, setStreet] = useState("")
  const [houseNumber, setHouseNumber] = useState("")
  const [zipcode, setZipcode] = useState("")
  const [city, setCity] = useState("")
  const [phone, setPhone] = useState("")
  const [foodbankId, setFoodbankId] = useState<number>(0)
  const [error, setError] = useState({ message: "", success: false })

  const { foodbanks, loading: loadingFoodbanks } = useFoodbanks()

  const handleRegister = async () => {
    if (!foodbankId || foodbankId === 0) {
      setError({ message: "Selecteer een voedselbank", success: false })
      return
    }

    const result = await useRegisterUser(
      firstName,
      lastName,
      email,
      password,
      street,
      houseNumber,
      zipcode,
      city,
      phone,
      foodbankId
    )
    setError(result)
    if (result.success) {
      alert(result.message)
      router.push("/login")
    }
  }

  return (
    <ScrollView
      style={globalStyles.mainbackground}
      contentContainerStyle={[globalStyles.container, localStyles.container]}
    >
      <View>
        <Title text="Registreren" />
        {error && !error.success && error.message && (
          <Text style={[globalStyles.errorText]}>{error.message}</Text>
        )}

        <HrInput
          title="Voornaam"
          options={{
            value: firstName,
            onChangeText: setFirstName,
          }}
        />
        <HrInput
          title="Achternaam"
          options={{
            value: lastName,
            onChangeText: setLastName,
          }}
        />
        <HrInput
          title="Email"
          options={{
            value: email,
            onChangeText: setEmail,
          }}
        />
        <HrInput
          title="Wachtwoord"
          options={{
            value: password,
            onChangeText: setPassword,
            secureTextEntry: true,
          }}
        />
        <HrInput
          title="Straat"
          options={{
            value: street,
            onChangeText: setStreet,
          }}
        />
        <HrInput
          title="Huisnummer"
          options={{
            value: houseNumber,
            onChangeText: setHouseNumber,
          }}
        />
        <HrInput
          title="Postcode"
          options={{
            value: zipcode,
            onChangeText: setZipcode,
          }}
        />
        <HrInput
          title="Stad"
          options={{
            value: city,
            onChangeText: setCity,
          }}
        />
        <HrInput
          title="Telefoon"
          options={{
            value: phone,
            onChangeText: setPhone,
          }}
        />

        <View style={localStyles.pickerContainer}>
          <Text style={localStyles.pickerLabel}>Voedselbank</Text>
          {loadingFoodbanks ? (
            <Text>Laden...</Text>
          ) : (
            <Picker
              selectedValue={foodbankId}
              onValueChange={(itemValue) => setFoodbankId(itemValue)}
              style={localStyles.picker}
            >
              <Picker.Item label="Selecteer een voedselbank" value={0} />
              {foodbanks.map((foodbank) => (
                <Picker.Item
                  key={foodbank.foodbank_id}
                  label={`${foodbank.name} - ${foodbank.city}`}
                  value={foodbank.foodbank_id}
                />
              ))}
            </Picker>
          )}
        </View>

        <HrButton text="Registreren" onToggle={handleRegister} />
      </View>
    </ScrollView>
  )
}

const localStyles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 15,
  },
  pickerContainer: {
    marginBottom: 15,
  },
  pickerLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  picker: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
  },
})
