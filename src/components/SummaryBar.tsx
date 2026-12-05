import { StyleSheet, Text, View } from "react-native";

import { colors, STATUS_COLORS } from "../constants/theme";
import { STATUSES } from "../schemas/applicationSchema";
import type { JobApplication } from "../types/application";

export function SummaryBar({ applications }: { applications: JobApplication[] }) {
  return (
    <View style={styles.card}>
      <Text style={styles.total}>{applications.length}</Text>
      <Text style={styles.totalLabel}>
        {applications.length === 1 ? "application" : "applications"} in total
      </Text>
      <View style={styles.row}>
        {STATUSES.map((status) => (
          <View key={status} style={styles.box}>
            <Text style={[styles.number, { color: STATUS_COLORS[status] }]}>
              {applications.filter((a) => a.status === status).length}
            </Text>
            <Text style={styles.label}>{status}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, alignItems: "center" },
  total: { fontSize: 36, fontWeight: "800", color: colors.text },
  totalLabel: { fontSize: 13, color: colors.muted, marginBottom: 12 },
  row: { flexDirection: "row", width: "100%" },
  box: { flex: 1, alignItems: "center" },
  number: { fontSize: 22, fontWeight: "800" },
  label: { fontSize: 12, color: colors.muted },
});
