import AsyncStorage from "@react-native-async-storage/async-storage";

import type { JobApplication } from "../types/application";

const STORAGE_KEY = "applications";

// First launch: nothing is stored, so getItem gives null and we return an empty list.
export async function loadApplications(): Promise<JobApplication[]> {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    if (saved === null) return [];
    return JSON.parse(saved); // AsyncStorage only stores strings
  } catch {
    return [];
  }
}

export async function saveApplications(applications: JobApplication[]) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  } catch {
    console.log("Could not save applications");
  }
}
