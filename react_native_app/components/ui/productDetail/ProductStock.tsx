import { View, Text, StyleSheet } from "react-native"
import { MaterialIcons } from '@expo/vector-icons';

export default function ProductStock({ voorraad }: { voorraad: number }) {
    const inStock = voorraad > 0;

    return (
        <View style={styles.stockRow}>
            <Text style={styles.stockLabel}>Beschikbaarheid</Text>
            <View style={styles.stockInfoRow}>
                <Text style={[styles.stockText, { color: inStock ? '#10B981' : '#EF4444'}]}>{ inStock ? 'Op voorraad' : 'Niet op voorraad'}</Text>
                <MaterialIcons name={inStock ? 'check-circle' : 'cancel'} size={24} color={inStock ? '#10B981' : '#EF4444'}></MaterialIcons>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    stockRow: {
        marginTop: 8,
        marginBottom: 16,
    },
    stockLabel: {
        fontSize: 16,
        color: '#4B5563',
        marginBottom: 2,
    },
    stockInfoRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    stockText: {
        fontSize: 18,
        fontWeight: '500',
        marginRight: 6,
    },
    stockIcon: {
        fontSize: 20,
    },

})