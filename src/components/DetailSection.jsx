import { StyleSheet, Text, View } from "react-native";

export default function DetailSection({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 22,
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1F1A17",
    marginBottom: 12,
  },
});
