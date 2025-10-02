"use client";

import { Chip, useTheme } from "@mui/material";
import { t } from "@/utils/i18n";

type PropsType = {
  active: boolean;
};

export default function StatusChip({ active }: PropsType) {
  const theme = useTheme();
  const successColor = theme.palette.success.main;
  const textSecondaryColor = theme.palette.text.secondary;
  return active ? (
    <Chip
      label={t("public")}
      size="small"
      sx={{
        color: successColor,
        backgroundColor: `${successColor}22`,
      }}
    />
  ) : (
    <Chip
      label={t("private")}
      size="small"
      sx={{ color: textSecondaryColor }}
    />
  );
}
