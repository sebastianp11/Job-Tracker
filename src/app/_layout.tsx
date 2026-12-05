import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { colors } from "../constants/theme";
import { ApplicationsProvider } from "../context/ApplicationsContext";

export default function RootLayout() {
  return (
    <ApplicationsProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.header },
          headerTintColor: colors.text,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Job Applications" }} />
        <Stack.Screen name="form" options={{ title: "Application" }} />
      </Stack>
    </ApplicationsProvider>
  );
}
