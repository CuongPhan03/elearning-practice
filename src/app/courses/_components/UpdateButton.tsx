import Link from "next/link";

import { IconButton, useTheme } from "@mui/material";
import { IconPencil } from "@tabler/icons-react";

import { PATH } from "@/constants";

type PropsType = {
  courseId: number;
};

export default function UpdateButton({ courseId }: PropsType) {
  const theme = useTheme();
  const warningColor = theme.palette.warning.main;

  return (
    <IconButton component={Link} href={PATH.UPDATE_COURSE(courseId)}>
      <IconPencil color={warningColor} size={22} />
    </IconButton>
  );
}
