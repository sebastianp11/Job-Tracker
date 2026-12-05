import { StyleSheet, Text, View } from "react-native";

import { colors } from "../constants/theme";

export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", padding: 40, gap: 8 },
  title: { fontSize: 18, fontWeight: "700", color: colors.text },
  message: { fontSize: 15, color: colors.muted, textAlign: "center" },
});
