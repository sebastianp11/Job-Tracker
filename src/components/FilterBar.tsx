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
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              allowFontScaling={false}
              style={[styles.text, { color: selected ? colors.background : color }]}
            >
              {filter}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 4 },
  button: { flex: 1, paddingVertical: 10, paddingHorizontal: 4, borderWidth: 1.5, borderRadius: 20, alignItems: "center" },
  text: { width: "100%", textAlign: "center", fontSize: 12, fontWeight: "700" },
});
