import { IBill } from "@/hooks/useBills";
import { useThemeColor } from "@/hooks/useThemeColor";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface BillCardProps {
    bill: IBill;
    onDelete: (scannedString: string) => void;
}

export const BillCard: React.FC<BillCardProps> = ({ bill, onDelete }) => {
    const background = useThemeColor({}, "surface");
    const textColor = useThemeColor({}, "text");
    const accent = useThemeColor({}, "accent");

    const payableAmount =
        bill.penalty === 0
            ? bill.penalty_0_amount
            : bill.penalty === 1
                ? bill.penalty_1_amount
                : bill.penalty_2_amount;

    return (
        <View style={[styles.card, { backgroundColor: background }]}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: textColor }]}>
                    Ref: {bill.ref}
                </Text>
                <TouchableOpacity
                    onPress={() => onDelete(bill.scannedString)}
                    style={[styles.deleteBtn]} // transparent bg
                >
                    <Ionicons name="trash" color={"red"} size={18} />
                </TouchableOpacity>
            </View>

            <Text style={[styles.text, { color: textColor }]}>
                Penalty Tier: {bill.penalty}
            </Text>
            <Text style={[styles.amount, { color: accent }]}>
                Payable: {payableAmount} PKR
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        elevation: 2,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
    },
    text: {
        fontSize: 14,
        marginBottom: 4,
    },
    amount: {
        fontSize: 16,
        fontWeight: "bold",
    },
    deleteBtn: {
        borderRadius: 5,
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    deleteText: {
        fontWeight: "bold",
        fontSize: 14,
    },
});
