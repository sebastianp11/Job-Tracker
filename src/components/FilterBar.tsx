import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, STATUS_COLORS } from "../constants/theme";
import { STATUSES, type Status } from "../schemas/applicationSchema";

export type Filter = "All" | Status;
const FILTERS: Filter[] = ["All", ...STATUSES];

export function FilterBar({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  return (
    <View style={styles.row}>
      {FILTERS.map((filter) => {
        const color = filter === "All" ? colors.text : STATUS_COLORS[filter];
        const selected = value === filter;
        return (
          <Pressable
            key={filter}
            onPress={() => onChange(filter)}
            style={[styles.button, { borderColor: color }, selected && { backgroundColor: color }]}
          >
            <Text style={[styles.text, { color: selected ? colors.background : color }]}>{filter}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 6 },
  button: { flex: 1, padding: 10, borderWidth: 1.5, borderRadius: 20, alignItems: "center" },
  text: { fontSize: 12, fontWeight: "700" },
});
