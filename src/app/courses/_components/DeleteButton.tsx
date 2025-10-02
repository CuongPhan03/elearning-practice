import { useState } from "react";
import { IconButton, useTheme } from "@mui/material";
import { IconTrash } from "@tabler/icons-react";

import { useDeleteCourse } from "@/hooks/courses";
import { t } from "@/utils/i18n";

import { ConfirmDialog } from "@/components/common";

type PropsType = {
  courseId: number;
};

export default function DeleteButton({ courseId }: PropsType) {
  const theme = useTheme();
  const errorColor = theme.palette.error.main;

  const [isOpen, setIsOpen] = useState<boolean>(false);

  const deleteCourse = useDeleteCourse();
  const handleDeleteCourse = () => {
    deleteCourse(courseId);
    setIsOpen(false);
  };

  return (
    <>
      <IconButton onClick={() => setIsOpen(true)}>
        <IconTrash color={errorColor} size={22} />
      </IconButton>
      <ConfirmDialog
        isOpen={isOpen}
        title={t("deleteCourse")}
        description={t("confirmDeleteCourse")}
        onConfirm={handleDeleteCourse}
        onCancel={() => setIsOpen(false)}
      />
    </>
  );
}
