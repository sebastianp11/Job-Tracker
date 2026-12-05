import { z } from "zod";

import { getToday } from "../utils/dates";

export const STATUSES = ["Applied", "Interview", "Offer", "Rejected"] as const;
export type Status = (typeof STATUSES)[number];

// Every field is a string because a TextInput always gives a string.
// Optional fields use "" when they are left empty.
export const applicationSchema = z
  .object({
    company: z.string().min(1, "Enter the company name"),
    jobTitle: z.string().min(1, "Enter the job title"),
    location: z.string().min(1, 'Enter a city, or type "Remote"'),
    dateApplied: z
      .string()
      .min(1, "Enter the date you applied, for example 2026-09-30")
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD, for example 2026-09-30"),
    status: z.enum(STATUSES),
    salaryMin: z.string().regex(/^\d*$/, "Numbers only, no $ or commas"),
    salaryMax: z.string().regex(/^\d*$/, "Numbers only, no $ or commas"),
    interviewDate: z
      .string()
      .regex(/^(\d{4}-\d{2}-\d{2})?$/, "Use the format YYYY-MM-DD, for example 2026-10-14"),
    offerAmount: z.string().regex(/^\d*$/, "Whole numbers only, no $, commas or decimals"),
    contactEmail: z.email("Enter a valid email like name@company.com, or leave it empty").or(z.literal("")),
    notes: z.string().max(500, "Notes can be at most 500 characters"),
  })
  // Rule 1: the date applied cannot be in the future
  .refine((data) => data.dateApplied <= getToday(), {
    message: "The date applied cannot be in the future",
    path: ["dateApplied"],
  })
  // Rule 2: if both salaries are entered, max must be at least min
  .refine(
    (data) => data.salaryMin === "" || data.salaryMax === "" || Number(data.salaryMax) >= Number(data.salaryMin),
    {
      message: "The maximum salary must be the same as or higher than the minimum",
      path: ["salaryMax"],
    },
  )
  // Rule 3: Interview status needs an interview date
  .refine((data) => data.status !== "Interview" || data.interviewDate !== "", {
    message: "Enter the interview date, for example 2026-10-14",
    path: ["interviewDate"],
  })
  // Rule 4: an interview date must be on or after the date applied
  .refine((data) => data.interviewDate === "" || data.interviewDate >= data.dateApplied, {
    message: "The interview date cannot be before the date you applied",
    path: ["interviewDate"],
  })
  // Rule 5: Offer status needs an offer amount (whole number is checked on the field)
  .refine((data) => data.status !== "Offer" || data.offerAmount !== "", {
    message: "Enter the offer amount as a whole number, for example 85000",
    path: ["offerAmount"],
  })
  // Rule 6: any other status must have an empty offer amount
  .refine((data) => data.status === "Offer" || data.offerAmount === "", {
    message: "Leave the offer amount empty unless the status is Offer",
    path: ["offerAmount"],
  });

export type ApplicationFormValues = z.infer<typeof applicationSchema>;

export const EMPTY_FORM_VALUES: ApplicationFormValues = {
  company: "",
  jobTitle: "",
  location: "",
  dateApplied: "",
  status: "Applied",
  salaryMin: "",
  salaryMax: "",
  interviewDate: "",
  offerAmount: "",
  contactEmail: "",
  notes: "",
};
