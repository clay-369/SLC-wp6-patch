import { Text, TouchableOpacity } from "react-native"
let globalStyles = require("@/units/stylesheet")

export default function HrButton({
  text,
  style,
  onToggle,
  response,
}: {
  text: string
  style?: any
  onToggle: any
  response?: any
}) {
  const onPress = async () => {
    const result = await onToggle()
    console.log("result", result)
    if (response) {
      response(result)
    }
  }

  return (
    <TouchableOpacity
      style={[globalStyles.mainButton, style]}
      onPress={onPress}
    >
      <Text style={[globalStyles.buttonTextWhite]}>{text}</Text>
    </TouchableOpacity>
  )
}
