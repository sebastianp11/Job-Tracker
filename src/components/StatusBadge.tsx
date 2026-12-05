import { StyleSheet, Text, View } from "react-native";

import { STATUS_COLORS } from "../constants/theme";
import type { Status } from "../schemas/applicationSchema";

export function StatusBadge({ status }: { status: Status }) {
  const { solid, tint } = STATUS_COLORS[status];
  return (
    <View style={[styles.badge, { backgroundColor: tint }]}>
      <Text style={[styles.text, { color: solid }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, alignSelf: "flex-start" },
  text: { fontSize: 12, fontWeight: "700" },
});
