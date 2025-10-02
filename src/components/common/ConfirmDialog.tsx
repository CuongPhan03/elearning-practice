import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";
import { t } from "@/utils/i18n";

type PropsType = {
  isOpen: boolean;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmDialog(props: PropsType) {
  const {
    isOpen,
    title = t("confirmTitle"),
    description,
    confirmText = t("yes"),
    cancelText = t("no"),
    onConfirm,
    onCancel,
  } = props;

  return (
    <Dialog open={isOpen} onClose={onCancel}>
      {title && <DialogTitle>{title}</DialogTitle>}
      {description && (
        <DialogContent>
          <DialogContentText>{description}</DialogContentText>
        </DialogContent>
      )}
      <DialogActions sx={{ paddingX: 3, paddingBottom: 2 }}>
        <Button onClick={onCancel} color="error" variant="outlined">
          {cancelText}
        </Button>
        <Button onClick={onConfirm} color="error" variant="contained">
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
