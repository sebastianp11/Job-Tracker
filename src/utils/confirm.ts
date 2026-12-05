import { Alert, Platform } from "react-native";

/**
 * Ask "are you sure?" before a destructive action.
 * Alert.alert shows buttons on iOS and Android but does nothing on web, so web
 * falls back to window.confirm (handy when testing in a browser).
 */
export function confirmDelete(title: string, message: string, onConfirm: () => void) {
  if (Platform.OS === "web") {
    if (typeof window !== "undefined" && window.confirm(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: "Cancel", style: "cancel" },
    { text: "Delete", style: "destructive", onPress: onConfirm },
  ]);
}
