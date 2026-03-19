import React from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
type CartSummaryDateProps = {
    selectedDate: Date | null;
    onChange: (date: Date) => void;
}
export default function CartSummaryDate({ selectedDate, onChange}: CartSummaryDateProps) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const minDate = new Date(today)
    minDate.setDate(today.getDate() + 1)
    const maxDate = new Date(today)
    maxDate.setDate(today.getDate() + 30)

    const [isCalendarVisible, setIsCalendarVisible] = React.useState(false);
    const [currentMonth, setCurrentMonth] = React.useState<Date>(() => {
        const d = new Date(minDate)
        d.setDate(1)
        return d;
    })
    const formattedDate = selectedDate ? selectedDate.toLocaleDateString("nl-NL", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }) : "Geen datum geselecteerd"
    const handleOpenCalendar = () => {
        setIsCalendarVisible(true);
    }
    const handleCloseCalendar = () => {
        setIsCalendarVisible(false);
    }
    const isDateInRange = (date: Date) => date >= minDate && date <= maxDate;
    const isDaySelected = (date: Date) => {
        if (!selectedDate) return false;
        return (
            selectedDate.getDate() === date.getDate() && selectedDate.getMonth() === date.getMonth() && selectedDate.getFullYear() === date.getFullYear()
        )
    }
    const handleSelectDay = (date: Date) => {
        onChange(date);
        setIsCalendarVisible(false);
    }
    const goToPrevMonth = () => {
        const next = new Date(currentMonth)
        next.setMonth(next.getMonth() - 1)
        const lastDayPrevMonth = new Date(next.getFullYear(), next.getMonth() + 1, 0)
        if (lastDayPrevMonth < minDate) return;
        setCurrentMonth(next)
    }
    const goToNextMonth = () => {
        const next = new Date(currentMonth)
        next.setMonth(next.getMonth() + 1)
        const firstDayNextMonth = new Date(next.getFullYear(), next.getMonth(), 1)
        if (firstDayNextMonth > maxDate) return;
        setCurrentMonth(next)
    }
    const canGoPrevMonth = () => {
        const prev = new Date(currentMonth)
        prev.setMonth(prev.getMonth() - 1)
        const lastDayPrevMonth = new Date(prev.getFullYear(), prev.getMonth() + 1, 0)
        return lastDayPrevMonth >= minDate;
    }
    const canGoNextMonth = () => {
        const next = new Date(currentMonth)
        next.setMonth(next.getMonth() + 1)
        const firstDayNextMonth = new Date(next.getFullYear(), next.getMonth(), 1)
        return firstDayNextMonth <= maxDate;
    }
    return (
        <View style={styles.section}>
            <Text style={styles.subTitle}>Bezorgdatum</Text>
            <View style={styles.dateRow}>
                <Text style={styles.helperText}>Selecteer Datum</Text>
                <TouchableOpacity style={styles.dateButton} activeOpacity={0.85} onPress={handleOpenCalendar}>
                    <MaterialIcons name="calendar-today" size={18} color="#F59E0B" />
                </TouchableOpacity>
            </View>
            <Modal visible={isCalendarVisible} transparent={true} animationType="fade" onRequestClose={handleCloseCalendar}>
                <View style={styles.calendarOverlay}>
                    <View style={styles.calendarContainer}>
                        <View style={styles.calendarHeaderRow}>
                            <TouchableOpacity onPress={goToPrevMonth} disabled={!canGoPrevMonth()} style={styles.monthNavButton} activeOpacity={0.7}>
                                <MaterialIcons name="chevron-left" size={22} color={canGoPrevMonth() ? "#4B5563" : "#D1D5DB"} />
                            </TouchableOpacity>
                            <Text style={styles.calendarTitle}>
                                {currentMonth.toLocaleDateString("nl-NL", {
                                    month: "long",
                                    year: "numeric",
                                })}
                            </Text>
                            <View style={styles.headerRightGroup}>
                                <TouchableOpacity onPress={goToNextMonth} disabled={!canGoNextMonth()} style={styles.monthNavButton} activeOpacity={0.7}>
                                    <MaterialIcons name="chevron-right" size={22} color={canGoNextMonth() ? "#4B5563" : "#D1D5DB"} />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={handleCloseCalendar} style={styles.calendarCloseButton} activeOpacity={0.7}>
                                    <MaterialIcons name="close" size={20} color="#6B7280" />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={styles.calendarSubHeaderRow}>
                            {['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'].map((d) => (
                                <Text key = {d} style={styles.weekdayLabel}>{d}</Text>
                            ))}
                        </View>
                        <View style={styles.calendarDaysGrid}>
                            {(() => {
                                const year = currentMonth.getFullYear()
                                const month = currentMonth.getMonth()
                                const firstDay = new Date(year, month, 1)
                                const firstWeekday = (firstDay.getDay() + 6) % 7;
                                const daysInMonth = new Date(year, month + 1, 0).getDate()
                                const totalCells = 42;

                                return Array.from({ length: totalCells}).map((_, index) => {
                                    const dayNumber = index - firstWeekday + 1;
                                    if (dayNumber < 1 || dayNumber > daysInMonth) {
                                        return <View key={index} style={styles.calendarDayCell} />;
                                    }
                                    const date = new Date(year, month, dayNumber)
                                    const isSunday = date.getDay() === 0
                                    const inRange = isDateInRange(date) && !isSunday
                                    const selected = isDaySelected(date)

                                    return (
                                        <TouchableOpacity key={index} style={[styles.calendarDayCell, !inRange && styles.calendarDayCellDisabled, selected && styles.calendarDayCellSelected,]} activeOpacity={inRange ? 0.8 : 1} onPress={() => inRange && handleSelectDay(date)}>
                                            <Text style={[styles.calendarDayText, !inRange && styles.calendarDayTextDisabled, selected && styles.calendarDayTextSelected,]}>
                                                {dayNumber}
                                            </Text>
                                        </TouchableOpacity>
                                    )
                                })

                            })()}
                        </View>
                    </View>
                </View>

            </Modal>
            {selectedDate && (
                <>
                    <Text style={[styles.helperText, styles.helperMarginTop]}>
                        Geselecteerde datum
                    </Text>
                    <View style={styles.dateDisplayBox}>
                        <Text style={styles.dateDisplayText}>{formattedDate}</Text>
                    </View>
                </>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    section: {
        borderTopWidth: 1,
        borderTopColor: "#E5E7EB",
        paddingTop: 12,
        marginTop: 8,
    },
    subTitle: {
        fontSize: 15,
        fontWeight: "500",
        color: "#111827",
        marginBottom: 4,
    },
    helperText: {
        fontSize: 12,
        color: "#6B7280",
    },
    helperMarginTop: {
        marginTop: 8,
    },
    dateRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        marginTop: 8,
    },
    dateButton: {
        width: 28,
        height: 28,
        alignItems: "center",
        justifyContent: "center",

    },
    dateDisplayBox: {
        marginTop: 4,
        alignSelf: "flex-start",
    },
    dateDisplayText: {
        fontSize: 13,
        fontWeight: "500",
        color: "#111827",
    },
    calendarOverlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.25)",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    calendarContainer: {
        width: "100%",
        maxWidth: 420,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        paddingHorizontal: 20,
        paddingVertical: 18,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 5,
    },
    calendarHeaderRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 8,
    },
    calendarTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    },
    monthNavButton: {
        paddingHorizontal: 4,
        paddingVertical: 4,
        borderRadius: 999,
    },
    calendarSubHeaderRow: {
        flexDirection: "row",
        marginBottom: 6,
        paddingHorizontal: 2,
    },
    weekdayLabel: {
        flex: 1,
        textAlign: "center",
        fontSize: 11,
        color: "#6B7280",
        textTransform: "lowercase",
    },
    calendarCloseButton: {
        paddingHorizontal: 4,
        paddingVertical: 2,
        alignItems: "center",
        justifyContent: "center",

    },
    calendarCloseText: {
        fontSize: 20,
        lineHeight: 22,
        color: "#F59E0B",
    },
    calendarMonthLabel: {
        fontSize: 13,
        color: "#6B7280",
        marginBottom: 12,
    },
    calendarDaysGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
    },
    calendarDayCell: {
        flexBasis: "14.28%",
        height: 36,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 8,
        borderRadius: 18,
    },
    calendarDayCellDisabled: {
        opacity: 0.35,
    },
    calendarDayCellSelected: {
        backgroundColor: "#F59E0B",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1},
        shadowOpacity: 0.15,
        shadowRadius: 2,
    },
    calendarDayText: {
        fontSize: 13,
        color: "#111827",
    },
    calendarDayTextDisabled: {
        color: "#9CA3AF",
    },
    calendarDayTextSelected: {
        color: "#FFFFFF",
    },
    headerRightGroup: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    }

})