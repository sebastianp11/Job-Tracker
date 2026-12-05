import type { Status } from "../schemas/applicationSchema";

// Dark grey and navy theme. Change the colours here and the whole app updates.
export const colors = {
  background: "#14171C", // screen background (dark grey)
  surface: "#1E232B", // cards and inputs
  header: "#16233D", // navy header
  text: "#E6EAF0",
  muted: "#9AA4B2",
  border: "#39414E",
  primary: "#3B6FD4", // buttons (blue)
  danger: "#F87171",
  dangerBg: "#3A1D20",
};

// One colour per status, used the same way on every screen
export const STATUS_COLORS: Record<Status, string> = {
  Applied: "#5B9BFF",
  Interview: "#F5B041",
  Offer: "#4ADE80",
  Rejected: "#F87171",
};
