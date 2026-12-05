import type { ApplicationFormValues } from "../schemas/applicationSchema";

/** A saved application: the form values plus the id used to find it again. */
export type JobApplication = ApplicationFormValues & { id: string };
