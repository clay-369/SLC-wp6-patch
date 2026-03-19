import React, { useState } from 'react';
import { Alert, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import CartSummaryDate from "./CartSummaryDate";
import CartSummaryActions from "./CartSummaryActions";
import CartSummaryInfo from "./CartSummaryInfo";
import useCart from "@/hooks/useCart";

export default function CartSummary(){
    const router = useRouter();
    const { checkout, checkoutLoading } = useCart();
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showDateError, setShowDateError] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const performCheckout = async () => {
        setSubmitError(null);
        const result = await checkout(selectedDate ?? undefined)
        if ((result as any)?.error != undefined) {
            const err = (result as any).error as string | null
            if (err) setSubmitError(err)
            return;
        }
        router.push('/profile');
    }
    const handleConfirm = () => {
        if (!checkoutLoading) {
            if (!selectedDate) {
                setShowDateError(true);
                return;
            }
            setShowDateError(false);
            setSubmitError(null);
            setShowConfirmModal(true)
        }
    }
    const handleConfirmYes = async () => {
        setShowConfirmModal(false)
        await performCheckout()
    }
    const handleConfirmNo = () => {
        setShowConfirmModal(false)
    }
    const handleContinueShopping = () => {
        router.push('/products');
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Overzicht</Text>
                <Text style={styles.cardSubTitle}>Controleer hier je bestelling en bezorggegevens!</Text>
                {submitError && (
                    <View style={styles.submitErrorRow} accessibilityRole="alert" accessibilityLabel={submitError}>
                        <MaterialIcons name="error-outline" size={18} color="#DC2626" style={styles.submitErrorIcon} />
                        <Text style={styles.submitErrorText}>{submitError}</Text>
                    </View>
                )}
                <CartSummaryInfo />
                <CartSummaryDate selectedDate={selectedDate} onChange={(date) => {setSelectedDate(date); setShowDateError(false); setSubmitError(null)}} />
                {showDateError && (
                    <Text style={styles.dateErrorTextSubtle}>Kies eerst een bezorgdatum om verder te gaan!</Text>
                )}
                <CartSummaryActions
                    onConfirm={handleConfirm}
                    onContinueShopping={handleContinueShopping}
                />
            </View>
            <Modal visible={showConfirmModal} transparent={true} animationType="fade" onRequestClose={handleConfirmNo}>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>Weet je zeker dat dit je bestelling is?</Text>
                        <Text style={styles.modalText}>Controleer nog even je pakket voor de zekerheid, en je bezorgdatum. Klopt het?</Text>
                        <View style={styles.modalButtonsRow}>
                            <Pressable style={[styles.modalButton, styles.modalCancelButton]} onPress={handleConfirmNo}>
                                <Text style={[styles.modalButtonText, styles.modalCancelButtonText]}>Annuleren</Text>
                            </Pressable>
                            <Pressable style={[styles.modalButton, styles.modalConfirmButton]} onPress={handleConfirmYes}>
                                <Text style={[styles.modalButtonText, styles.modalConfirmButtonText]}>Bevestigen</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>

            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        maxWidth: 420,
        paddingVertical: 0,

    },
    dateErrorTextSubtle: {
        color: '#B91C1C',
        fontSize: 12,
        marginTop: 2,
        marginBottom: 8,
        fontWeight: '400',
        opacity: 0.85,
    },
    card: {
        width: "100%",
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        paddingHorizontal: 20,
        paddingVertical: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 4,
    },
    cardSubTitle: {
        fontSize: 14,
        color: "#6B7280",
        marginBottom: 4,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.35)",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    modalCard: {
        width: "100%",
        maxWidth: 420,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        paddingHorizontal: 20,
        paddingVertical: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 6,

    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#111827",
        marginBottom: 8,
    },
    modalText: {
        fontSize: 14,
        color: "#4B5563",
        marginBottom: 16,
    },
    modalButtonsRow: {
        flexDirection: "row",
        justifyContent: "flex-end",
        gap: 8,
    },
    modalButton: {
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 999,
    },
    modalCancelButton: {
        backgroundColor: "#F3F4F6",
    },
    modalConfirmButton: {
        backgroundColor: "#F59E0B",
    },
    modalButtonText: {
        fontSize: 14,
        fontWeight: "600",
    },
    modalCancelButtonText: {
        color: "#374151",
    },
    modalConfirmButtonText: {
        color: "#FFFFFF",
    },
    submitErrorRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },
    submitErrorIcon: {
        marginRight: 4,
    },
    submitErrorText: {
        color: "#DC2626",
        fontSize: 13,
        fontWeight: "600",
        lineHeight: 18,
    }
})