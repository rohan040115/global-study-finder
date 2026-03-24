import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShadowVisible: false,
        headerStyle: { backgroundColor: "#F6EFE8" },
        headerTintColor: "#1F1A17",
        headerTitleStyle: { fontWeight: "700" },
        contentStyle: { backgroundColor: "#F6EFE8" },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="[slug]" options={{ title: "Program Details" }} />
    </Stack>
  );
}
