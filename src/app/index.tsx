import { useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { ApplicationRow } from "../components/ApplicationRow";
import { EmptyState } from "../components/EmptyState";
import { FilterBar, type Filter } from "../components/FilterBar";
import { SummaryBar } from "../components/SummaryBar";
import { colors } from "../constants/theme";
import { useApplications } from "../context/ApplicationsContext";

export default function HomeScreen() {
  const router = useRouter();
  const { applications, loaded } = useApplications();
  const [filter, setFilter] = useState<Filter>("All");

  if (!loaded) return <Text style={styles.loading}>Loading...</Text>;

  // Apply the filter, then sort with the newest date applied first
  const shown = filter === "All" ? applications : applications.filter((a) => a.status === filter);
  const sorted = [...shown].sort((a, b) => b.dateApplied.localeCompare(a.dateApplied));

  return (
    <View style={styles.screen}>
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.gap} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <SummaryBar applications={applications} />
            <FilterBar value={filter} onChange={setFilter} />
          </View>
        }
        renderItem={({ item }) => (
          <ApplicationRow item={item} onPress={() => router.push({ pathname: "/form", params: { id: item.id } })} />
        )}
        ListEmptyComponent={
          applications.length === 0 ? (
            <EmptyState title="No applications yet" message='Tap "Add application" to record your first job.' />
          ) : (
            <EmptyState title={`No ${filter} applications`} message="Try a different filter." />
          )
        }
      />
      <Pressable onPress={() => router.push("/form")} style={styles.addButton}>
        <Text style={styles.addText}>+ Add application</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  loading: { padding: 24, textAlign: "center", color: colors.text },
  list: { padding: 16, paddingBottom: 100 },
  header: { gap: 12, marginBottom: 16 },
  gap: { height: 10 },
  addButton: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 24,
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  addText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
