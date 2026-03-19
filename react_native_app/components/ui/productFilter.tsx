import { useState } from "react"
import {
  Modal,
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native"
import { IconSymbol } from "@/components/ui/icon-symbol"


export type ProductFilters = {
  soorten: string[]
  organisaties: string[]
  regio: string[]
}

type Props = {
  filters: ProductFilters
  setFilters: (f: ProductFilters) => void
  options: {
    soorten: string[]
    organisaties: string[]
    regio: string[]
  }
}

export function ProductFilter({ filters, setFilters, options }: Props) {
  const [visible, setVisible] = useState(false)
  function toggleFilter(type: keyof ProductFilters, value: string) {
    setFilters({
      ...filters,
      [type]: filters[type].includes(value)
        ? filters[type].filter((v) => v !== value)
        : [...filters[type], value],
    })
  }
  return (
    <>
      <TouchableOpacity style={styles.button} onPress={() => setVisible(true)}>
        <Text style={styles.buttonText}>Sorteer </Text>
        <IconSymbol
          name="chevron.right"
          style={{ transform: [{ rotate: visible ? "270deg" : "90deg" }] }}
          color="#FFF"
          size={18}
        />
      </TouchableOpacity>
      <Modal visible={visible} transparent animationType="fade">
        <Pressable style={styles.overlay} onPress={() => setVisible(false)}>
          <View style={styles.popup}>
            <Text style={styles.title}>Sorteer op</Text>
            <ScrollView>
              {Object.entries(options).map(([type, options]) => (
                <View key={type} style={styles.section}>
                  <Text style={styles.sectionTitle}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Text>
                  {options.map((option) => (
                    <TouchableOpacity
                      key={option}
                      style={styles.checkboxRow}
                      onPress={() =>
                        toggleFilter(type as keyof ProductFilters, option)
                      }
                    >
                      <View
                        style={[
                          styles.checkbox,
                          filters[type as keyof ProductFilters].includes(
                            option
                          ) && styles.checked,
                        ]}
                      >
                        {filters[type as keyof ProductFilters].includes(
                          option
                        ) && <Text style={styles.checkmark}>✓</Text>}
                      </View>
                      <Text style={styles.optionText}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ))}
            </ScrollView>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setVisible(false)}
            >
              <Text style={styles.closeText}>Sluiten</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </>
  )
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F59E0B",
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    paddingHorizontal: 12,
    height: 50,
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 16,
  },
  overlay: {
    flex: 1,
    backgroundColor: "#00000055",
    justifyContent: "center",
    alignItems: "center",
  },
  popup: {
    width: 320,
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 18,
    elevation: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 10,
    color: "#F59E0B",
    textAlign: "center",
  },
  section: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: "600",
    fontSize: 15,
    marginBottom: 6,
    color: "#11181C",
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#F59E0B",
    marginRight: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF",
  },
  checked: {
    backgroundColor: "#F59E0B",
  },
  checkmark: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 16,
  },
  optionText: {
    fontSize: 15,
    color: "#11181C",
  },
  closeBtn: {
    marginTop: 10,
    backgroundColor: "#F59E0B",
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
  },
  closeText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 16,
  },
})
