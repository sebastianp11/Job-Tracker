import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, STATUS_COLORS } from "../constants/theme";
import type { JobApplication } from "../types/application";

export function ApplicationRow({ item, onPress }: { item: JobApplication; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.card, { borderLeftColor: STATUS_COLORS[item.status] }]}>
      <View style={styles.top}>
        <Text style={styles.company}>{item.company}</Text>
        <Text style={[styles.status, { color: STATUS_COLORS[item.status] }]}>{item.status}</Text>
      </View>
      <Text style={styles.title}>{item.jobTitle}</Text>
      <Text style={styles.meta}>
        {item.location} · Applied {item.dateApplied}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: 10, borderLeftWidth: 6, padding: 14, gap: 4 },
  top: { flexDirection: "row", justifyContent: "space-between" },
  company: { fontSize: 17, fontWeight: "700", color: colors.text },
  status: { fontSize: 14, fontWeight: "700" },
  title: { fontSize: 15, color: colors.text },
  meta: { fontSize: 13, color: colors.muted },
});
