import { ScrollView, StatusBar, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import { programs } from "../src/data/program";
import InfoChip from "../src/components/InfoChip";
import DetailSection from "../src/components/DetailSection";

export default function Details() {
  const { slug } = useLocalSearchParams();
  const { width } = useWindowDimensions();
  const horizontalPadding = width >= 1024 ? 32 : width >= 680 ? 24 : 20;

  const program = programs.find((p) => p.id === slug);

  if (!program) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>Program not found</Text>
        <Text style={styles.emptyText}>
          The selected study option is unavailable right now.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6EFE8" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.content,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentWrap}>
          <View style={styles.heroCard}>
            <Text style={styles.country}>{program.country}</Text>
            <Text style={styles.title}>{program.university}</Text>
            <Text style={styles.subtitle}>
              {program.city} • {program.degree}
            </Text>
            <Text style={styles.overview}>{program.overview}</Text>
          </View>

          <View style={styles.chipGrid}>
            <InfoChip label="Duration" value={program.duration} />
            <InfoChip label="Intake" value={program.intake} />
            <InfoChip label="Tuition" value={program.tuition} />
            <InfoChip label="Category" value={program.rankingTag} />
          </View>

          <DetailSection title="About this program">
            <Text style={styles.bodyText}>{program.description}</Text>
          </DetailSection>

          <DetailSection title="Why students choose it">
            <View style={styles.highlightList}>
              {program.highlights.map((highlight) => (
                <View key={highlight} style={styles.highlightItem}>
                  <View style={styles.bullet} />
                  <Text style={styles.highlightText}>{highlight}</Text>
                </View>
              ))}
            </View>
          </DetailSection>

          <DetailSection title="Quick snapshot">
            <InfoChip
              label="Best for"
              value="International students exploring global opportunities"
              subtle
            />
          </DetailSection>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F6EFE8",
  },
  container: {
    flex: 1,
    backgroundColor: "#F6EFE8",
  },
  content: {
    paddingBottom: 36,
    width: "100%",
    maxWidth: 1120,
    alignSelf: "center",
  },
  contentWrap: {
    width: "100%",
  },
  heroCard: {
    backgroundColor: "#FFF9F3",
    borderRadius: 28,
    padding: 22,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#F0E2D4",
  },
  country: {
    alignSelf: "flex-start",
    backgroundColor: "#E1F0F2",
    color: "#1B4D59",
    fontSize: 12,
    fontWeight: "800",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    marginBottom: 16,
  },
  title: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "800",
    color: "#1F1A17",
    marginBottom: 10,
  },
  subtitle: {
    color: "#6E6258",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 16,
  },
  overview: {
    color: "#433831",
    fontSize: 16,
    lineHeight: 24,
  },
  chipGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginBottom: 12,
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 24,
    color: "#433831",
  },
  highlightList: {
    gap: 12,
  },
  highlightItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  bullet: {
    width: 9,
    height: 9,
    borderRadius: 999,
    backgroundColor: "#D27B42",
    marginTop: 7,
  },
  highlightText: {
    flex: 1,
    color: "#433831",
    fontSize: 15,
    lineHeight: 22,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: "#F6EFE8",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1F1A17",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: "#655A51",
    textAlign: "center",
  },
});
