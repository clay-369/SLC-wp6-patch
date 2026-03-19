import React from "react"
import { View, TouchableOpacity, Text, StyleSheet } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import useCart from "@/hooks/useCart"
import { useAuth } from "@/contexts/AuthContext"
export default function CartButoon() {
    const router = useRouter()
    const { itemCount } = useCart()
    const { isAdmin } = useAuth()

    if (isAdmin) {
        return (
            <TouchableOpacity style={styles.button} onPress={() => router.push("/productAdd/productAdd")} accessibilityLabel="Product Toevoegen">
                <View style={styles.iconWrap}> <MaterialIcons name="add" size={26} color="#FFF" /> </View>
            </TouchableOpacity>
        )
    }
    return (
        <TouchableOpacity style={styles.button} onPress={() => router.push("/cart/cart")} accessibilityLabel="Winkelwagen">
            <View style={styles.iconWrap}>
                <MaterialIcons name="shopping-cart" size={26} color="#FFF"></MaterialIcons>
                {itemCount > 0 && (
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{itemCount > 9 ? "9+" : itemCount}</Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        height: 50,
        minWidth: 50,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 4,
        paddingHorizontal: 12,
        backgroundColor: "#F59E0B",
        borderRadius: 8,
    },
    iconWrap: {
        position: "relative",
        width: 34,
        height: 34,
        justifyContent: "center",
        alignItems: "center",
    },
    badge: {
        position: "absolute",
        top: -6,
        right: -6,
        backgroundColor: "#1F2937",
        borderRadius: 9,
        minWidth: 18,
        height: 18,
        paddingHorizontal: 4,
        justifyContent: "center",
        alignItems: "center",
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.25,
        shadowRadius: 1.5,

    },
    badgeText: {
        color: "#FFF",
        fontSize: 12,
        fontWeight: "600",
        textAlign: "center",
    }
})