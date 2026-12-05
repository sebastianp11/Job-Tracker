import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { colors, STATUS_COLORS } from "../constants/theme";
import { applicationSchema, STATUSES, type ApplicationFormValues } from "../schemas/applicationSchema";
import { FormField } from "./FormField";

type Props = {
  defaultValues: ApplicationFormValues;
  submitLabel: string;
  onSubmit: (values: ApplicationFormValues) => void;
  onDelete?: () => void; // only given when editing
};

export function ApplicationForm({ defaultValues, submitLabel, onSubmit, onDelete }: Props) {
  const { control, handleSubmit, watch, setValue, clearErrors } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues,
    // "onTouched": check a field when the user leaves it, then on every change after that
    mode: "onTouched",
  });

  const status = watch("status");
  const offerAmount = watch("offerAmount");

  const chooseStatus = (newStatus: ApplicationFormValues["status"], onChange: (s: string) => void) => {
    onChange(newStatus);
    // Clear the interview date when it is hidden for the new status
    if (newStatus !== "Interview") setValue("interviewDate", "");
    clearErrors("interviewDate");
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Job details</Text>
        <FormField control={control} name="company" label="Company *" />
        <FormField control={control} name="jobTitle" label="Job title *" />
        <FormField control={control} name="location" label="Location *" placeholder='City, or "Remote"' />
        <FormField
          control={control}
          name="dateApplied"
          label="Date applied *"
          placeholder="YYYY-MM-DD"
          autoCapitalize="none"
        />
        </View>

        <View style={styles.section}>
        <Text style={styles.sectionTitle}>Status *</Text>
        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <View style={styles.statusRow}>
              {STATUSES.map((s) => (
                <Pressable
                  key={s}
                  onPress={() => chooseStatus(s, field.onChange)}
                  style={[
                    styles.statusButton,
                    { borderColor: STATUS_COLORS[s] },
                    field.value === s && { backgroundColor: STATUS_COLORS[s] },
                  ]}
                >
                  <Text
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.7}
                    allowFontScaling={false}
                    style={[styles.statusText, { color: field.value === s ? colors.background : STATUS_COLORS[s] }]}
                  >
                    {s}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        />

        {status === "Interview" && (
          <FormField
            control={control}
            name="interviewDate"
            label="Interview date *"
            placeholder="YYYY-MM-DD"
            autoCapitalize="none"
          />
        )}
        {/* Shown for Offer, or while an offer amount is still typed in, so rule 6 can show its message */}
        {(status === "Offer" || offerAmount !== "") && (
          <FormField
            control={control}
            name="offerAmount"
            label="Offer amount *"
            placeholder="e.g. 85000"
            keyboardType="number-pad"
          />
        )}

        </View>

        <View style={styles.section}>
        <Text style={styles.sectionTitle}>Extra details</Text>
        <FormField control={control} name="salaryMin" label="Salary minimum" keyboardType="number-pad" />
        <FormField control={control} name="salaryMax" label="Salary maximum" keyboardType="number-pad" />
        <FormField
          control={control}
          name="contactEmail"
          label="Contact email"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <FormField control={control} name="notes" label="Notes (500 characters at most)" multiline />
        </View>

        <Pressable onPress={() => handleSubmit(onSubmit)()} style={styles.saveButton}>
          <Text style={styles.saveText}>{submitLabel}</Text>
        </Pressable>

        {onDelete && (
          <Pressable onPress={onDelete} style={styles.deleteButton}>
            <Text style={styles.deleteText}>Delete application</Text>
          </Pressable>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 16, gap: 14, paddingBottom: 48 },
  section: { backgroundColor: colors.surface, borderRadius: 12, padding: 14, gap: 14 },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: colors.text },
  statusRow: { flexDirection: "row", gap: 4 },
  statusButton: { flex: 1, paddingVertical: 12, paddingHorizontal: 4, borderWidth: 1.5, borderRadius: 8, alignItems: "center" },
  statusText: { width: "100%", textAlign: "center", fontSize: 13, fontWeight: "700" },
  saveButton: { backgroundColor: colors.primary, padding: 14, borderRadius: 10, alignItems: "center" },
  saveText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  deleteButton: { borderWidth: 1.5, borderColor: colors.danger, padding: 14, borderRadius: 10, alignItems: "center" },
  deleteText: { color: colors.danger, fontSize: 16, fontWeight: "700" },
});
