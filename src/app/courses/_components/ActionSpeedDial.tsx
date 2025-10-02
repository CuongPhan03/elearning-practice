"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { SpeedDial, SpeedDialAction, useTheme } from "@mui/material";
import { IconDotsVertical, IconPencil, IconTrash } from "@tabler/icons-react";

import { useDeleteCourse } from "@/hooks/courses";
import { PATH } from "@/constants";

import { ConfirmDialog } from "@/components/common";
import { t } from "@/utils/i18n";

type PropsType = {
  courseId: number;
};

export default function ActionSpeedDial({ courseId }: PropsType) {
  const router = useRouter();
  const theme = useTheme();
  const activeBackgroundColor = theme.palette.action.focus;
  const disabledBackgroundColor = theme.palette.action.disabled;
  const warningColor = theme.palette.warning.main;
  const errorColor = theme.palette.error.main;

  const [isOpenDialog, setIsOpenDialog] = useState<boolean>(false);

  const deleteCourse = useDeleteCourse();
  const handleDeleteCourse = () => {
    deleteCourse(courseId);
    setIsOpenDialog(false);
  };

  return (
    <>
      <SpeedDial
        ariaLabel={`${courseId}`}
        FabProps={{
          size: "small",
          sx: {
            boxShadow: "none",
            backgroundColor: activeBackgroundColor,
            "&:hover": { backgroundColor: disabledBackgroundColor },
          },
        }}
        icon={<IconDotsVertical />}
        direction="left"
      >
        <SpeedDialAction
          icon={<IconTrash color={errorColor} />}
          slotProps={{ tooltip: { title: t("delete") } }}
          onClick={() => setIsOpenDialog(true)}
        />
        <SpeedDialAction
          icon={<IconPencil color={warningColor} />}
          slotProps={{ tooltip: { title: t("update") } }}
          onClick={() => router.push(PATH.UPDATE_COURSE(courseId))}
        />
      </SpeedDial>

      <ConfirmDialog
        isOpen={isOpenDialog}
        title={t("deleteCourse")}
        description={t("confirmDeleteCourse")}
        onConfirm={handleDeleteCourse}
        onCancel={() => setIsOpenDialog(false)}
      />
    </>
  );
}
