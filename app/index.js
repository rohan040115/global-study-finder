import { FlatList, StatusBar, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { router } from "expo-router";
import Card from "../src/components/Card";
import { SafeAreaView } from "react-native-safe-area-context";
import { programs } from "../src/data/program";

export default function Home() {
  const { width } = useWindowDimensions();
  const horizontalPadding = width >= 1024 ? 32 : width >= 680 ? 24 : 20;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6EFE8" />
      <FlatList
        data={programs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.content,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerWrap}>
            <View style={styles.hero}>
              <Text style={styles.eyebrow}>Global Study Finder</Text>
              <Text style={styles.title}>Discover study abroad programs built for ambitious students.</Text>
              <Text style={styles.subtitle}>
                Browse top universities, compare destinations, and open a detailed view for program insights.
              </Text>
              <View style={styles.heroStats}>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>{programs.length}</Text>
                  <Text style={styles.statLabel}>Programs</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>7</Text>
                  <Text style={styles.statLabel}>Countries</Text>
                </View>
              </View>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <Card item={item} onPress={() => router.push(`/${item.id}`)} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6EFE8",
  },
  content: {
    paddingTop: 10,
    paddingBottom: 28,
    width: "100%",
    maxWidth: 1120,
    alignSelf: "center",
  },
  headerWrap: {
    width: "100%",
  },
  hero: {
    backgroundColor: "#1B4D59",
    borderRadius: 28,
    padding: 22,
    marginBottom: 22,
  },
  eyebrow: {
    color: "#A9E4E8",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    fontWeight: "700",
    marginBottom: 10,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "800",
    marginBottom: 12,
  },
  subtitle: {
    color: "#D6EDF0",
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 20,
  },
  heroStats: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "wrap",
  },
  statCard: {
    flex: 1,
    minWidth: 140,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 18,
    padding: 14,
  },
  statValue: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 2,
  },
  statLabel: {
    color: "#C8E4E8",
    fontSize: 13,
    fontWeight: "600",
  },
});
