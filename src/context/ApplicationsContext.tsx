import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { loadApplications, saveApplications } from "../storage/applicationStorage";
import type { ApplicationFormValues } from "../schemas/applicationSchema";
import type { JobApplication } from "../types/application";

type ContextValue = {
  applications: JobApplication[];
  loaded: boolean;
  addApplication: (values: ApplicationFormValues) => void;
  updateApplication: (id: string, values: ApplicationFormValues) => void;
  removeApplication: (id: string) => void;
};

const ApplicationsContext = createContext<ContextValue | null>(null);

export function ApplicationsProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load the saved list when the app starts
  useEffect(() => {
    loadApplications().then((saved) => {
      setApplications(saved);
      setLoaded(true);
    });
  }, []);

  // Save whenever the list changes (but not before the first load is done)
  useEffect(() => {
    if (loaded) saveApplications(applications);
  }, [applications, loaded]);

  const addApplication = (values: ApplicationFormValues) => {
    const id = Date.now().toString();
    setApplications([...applications, { ...values, id }]);
  };

  // Edit: replace the application with the same id, so no copy is created
  const updateApplication = (id: string, values: ApplicationFormValues) => {
    setApplications(applications.map((app) => (app.id === id ? { ...values, id } : app)));
  };

  const removeApplication = (id: string) => {
    setApplications(applications.filter((app) => app.id !== id));
  };

  return (
    <ApplicationsContext.Provider
      value={{ applications, loaded, addApplication, updateApplication, removeApplication }}
    >
      {children}
    </ApplicationsContext.Provider>
  );
}

export function useApplications() {
  const context = useContext(ApplicationsContext);
  if (!context) throw new Error("useApplications must be used inside ApplicationsProvider");
  return context;
}
