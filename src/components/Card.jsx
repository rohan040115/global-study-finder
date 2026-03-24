import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Card({ item, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
    >
      <View style={styles.topRow}>
        <View style={styles.countryBadge}>
          <Text style={styles.countryText}>{item.country}</Text>
        </View>
        <Text style={styles.rankingTag}>{item.rankingTag}</Text>
      </View>

      <Text style={styles.title}>{item.university}</Text>
      <Text style={styles.location}>
        {item.city} • {item.degree}
      </Text>
      <Text style={styles.description} numberOfLines={2}>
        {item.description}
      </Text>

      <View style={styles.bottomRow}>
        <Text style={styles.meta}>{item.duration}</Text>
        <Text style={styles.meta}>{item.intake}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    padding: 18,
    marginBottom: 16,
    backgroundColor: "#FFF8F1",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#F1DED0",
    shadowColor: "#8C6A4B",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.92,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#241B15",
    marginBottom: 8,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    gap: 10,
    flexWrap: "wrap",
  },
  countryBadge: {
    backgroundColor: "#1F6F78",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  countryText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  rankingTag: {
    color: "#8A5A2B",
    fontSize: 12,
    fontWeight: "700",
  },
  location: {
    fontSize: 14,
    color: "#5E5145",
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: "#473C33",
    marginBottom: 16,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F0E2D5",
  },
  meta: {
    fontSize: 13,
    color: "#6E6258",
    fontWeight: "600",
  },
});
