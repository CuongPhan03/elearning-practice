"use client";

import { Snackbar, Alert } from "@mui/material";
import { useNotificationStore } from "@/store/notificationStore";

export default function NotificationProvider() {
  const { snackbarData, hide } = useNotificationStore();

  return (
    <Snackbar
      open={snackbarData.open}
      autoHideDuration={6000}
      onClose={hide}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <Alert
        onClose={hide}
        severity={snackbarData.severity}
        sx={{ width: "100%" }}
      >
        {snackbarData.message}
      </Alert>
    </Snackbar>
  );
}
