import { useNotificationStore } from "@/store";

export const useNotifications = () => {
  const { notify } = useNotificationStore.getState();

  return {
    notifySuccess: (message: string) => notify(message, "success"),
    notifyError: (message: string) => notify(message, "error"),
    notifyWarning: (message: string) => notify(message, "warning"),
    notifyInfo: (message: string) => notify(message, "info"),
  };
};
