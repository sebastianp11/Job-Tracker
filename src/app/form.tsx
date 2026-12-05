import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, Text } from "react-native";

import { colors } from "../constants/theme";
import { ApplicationForm } from "../components/ApplicationForm";
import { useApplications } from "../context/ApplicationsContext";
import { EMPTY_FORM_VALUES, type ApplicationFormValues } from "../schemas/applicationSchema";

// One screen for both: /form adds a new application, /form?id=123 edits that one
export default function FormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { applications, loaded, addApplication, updateApplication, removeApplication } = useApplications();

  if (!loaded) return <Text style={{ color: colors.text, padding: 16 }}>Loading...</Text>;

  // Find the saved application by its id (undefined when adding a new one)
  const existing = applications.find((app) => app.id === id);
  if (id && !existing) return <Text style={{ color: colors.text, padding: 16 }}>Application not found.</Text>;

  const handleSubmit = (values: ApplicationFormValues) => {
    if (existing) {
      updateApplication(existing.id, values);
    } else {
      addApplication(values);
    }
    router.back();
  };

  const handleDelete = () => {
    Alert.alert("Delete application?", "This cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          removeApplication(existing!.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <ApplicationForm
      defaultValues={existing ?? EMPTY_FORM_VALUES}
      submitLabel={existing ? "Save changes" : "Save application"}
      onSubmit={handleSubmit}
      onDelete={existing ? handleDelete : undefined}
    />
  );
}
