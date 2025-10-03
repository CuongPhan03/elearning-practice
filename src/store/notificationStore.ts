import { AlertProps } from "@mui/material";
import { create } from "zustand";

type CourseState = {
  snackbarData: {
    open: boolean;
    message: string;
    severity: AlertProps["severity"];
  };
  notify: (message: string, severity: AlertProps["severity"]) => void;
  hide: () => void;
};

export const useNotificationStore = create<CourseState>()((set) => ({
  snackbarData: {
    open: false,
    message: "",
    severity: "success",
  },

  notify: (message, severity) =>
    set({ snackbarData: { open: true, message, severity } }),

  hide: () =>
    set(({ snackbarData }) => ({
      snackbarData: { ...snackbarData, open: false },
    })),
}));
