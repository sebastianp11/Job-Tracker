import { Controller, type Control } from "react-hook-form";
import { StyleSheet, Text, TextInput, View, type TextInputProps } from "react-native";

import { colors } from "../constants/theme";
import type { ApplicationFormValues } from "../schemas/applicationSchema";

type Props = {
  control: Control<ApplicationFormValues>;
  name: Exclude<keyof ApplicationFormValues, "status">;
  label: string;
  placeholder?: string;
  keyboardType?: TextInputProps["keyboardType"];
  autoCapitalize?: TextInputProps["autoCapitalize"];
  multiline?: boolean;
};

export function FormField({ control, name, label, placeholder, keyboardType, autoCapitalize, multiline }: Props) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <View style={styles.wrap}>
          <Text style={styles.label}>{label}</Text>
          <TextInput
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder={placeholder}
            placeholderTextColor={colors.muted}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            multiline={multiline}
            style={[styles.input, multiline && styles.multiline, fieldState.error && styles.inputError]}
          />
          {fieldState.error ? <Text style={styles.error}>{fieldState.error.message}</Text> : null}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 4 },
  label: { fontSize: 14, fontWeight: "600", color: colors.muted },
  input: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.background,
  },
  multiline: { minHeight: 90, textAlignVertical: "top" },
  // Error styling on the input itself, not only the text underneath
  inputError: { borderColor: colors.danger, backgroundColor: colors.dangerBg },
  error: { color: colors.danger, fontSize: 13 },
});
