import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'

export default function ProductTabs({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void}) {
    return (
        <View style={styles.tabsRow}>
            {['Beschrijving', 'Pakketinformatie', 'Verzending'].map(tab => (
                <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} activeOpacity={0.7} style={styles.tabButton}>
                    <Text style={[styles.tab, activeTab === tab && styles.tabActive]}>{tab}</Text>
                    {activeTab === tab && <View style={styles.tabIndicator} />}
                </TouchableOpacity>
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
    tabsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 12,
    },
    tabButton: {
        alignItems: 'center',
        paddingVertical: 4,
        paddingHorizontal: 8,
    },
    tab: {
        fontSize: 16,
        color: '#4B5563',
        fontWeight: '500',
    },
    tabActive: {
        fontWeight: '600',
        color: '#F59E0B',
    },
    tabIndicator: {
        height: 2,
        width: '100%',
        backgroundColor: '#F59E0B',
        marginTop: 4,
        borderRadius: 1,
    }
})