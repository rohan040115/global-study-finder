import { StyleSheet, Text, View } from "react-native";

export default function InfoChip({ label, value, subtle = false }) {
  return (
    <View style={[styles.chip, subtle && styles.subtleChip]}>
      <Text style={[styles.label, subtle && styles.subtleLabel]}>{label}</Text>
      <Text style={[styles.value, subtle && styles.subtleValue]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    minWidth: "47%",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 18,
    backgroundColor: "#F7E8D8",
    marginBottom: 10,
  },
  subtleChip: {
    backgroundColor: "#F5F1EA",
  },
  label: {
    fontSize: 12,
    color: "#8A5A2B",
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    fontWeight: "700",
  },
  value: {
    fontSize: 15,
    color: "#2A211B",
    fontWeight: "700",
  },
  subtleLabel: {
    color: "#7A6C5F",
  },
  subtleValue: {
    color: "#352C25",
  },
});
