"use client";

import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActionArea,
  Stack,
  useTheme,
} from "@mui/material";

import type { Course } from "@/app/courses/_types/ui";
import { PATH } from "@/constants";
import { t } from "@/utils/i18n";
import { formatDate } from "@/utils/datetime";

import { ActionSpeedDial, StatusChip } from ".";

export default function CourseCard(props: Course) {
  const { id, title, category, price, isPublic, image, createdAt } = props;

  const theme = useTheme();
  const hoverColor = theme.palette.action.hover;

  const router = useRouter();

  return (
    <Card
      sx={{
        position: "relative",
        borderRadius: 3,
        backgroundColor: hoverColor,
        transition: "0.3s",
        "&:hover": { scale: 1.05 },
      }}
    >
      <Stack
        direction="row"
        sx={{
          position: "absolute",
          zIndex: 10,
          top: 2,
          right: 12,
        }}
      >
        <ActionSpeedDial courseId={id} />
      </Stack>
      <CardActionArea
        sx={{ height: "100%" }}
        onClick={() => router.push(PATH.COURSE_DETAIL(id))}
      >
        <CardMedia
          component="img"
          height="140"
          image={image}
          alt="Course Image"
        />
        <CardContent sx={{ height: "100%" }}>
          <Stack spacing={2}>
            <Stack spacing={1}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  fontSize: "1.15rem",
                  overflow: "hidden",
                  display: "-webkit-box",
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {title}
              </Typography>
              <Typography
                variant="h6"
                fontWeight={price === 0 ? 500 : 600}
                color={price === 0 ? "textDisabled" : "primary"}
              >
                {price === 0 ? t("free") : `$${price}`}
              </Typography>
            </Stack>
            <Stack
              direction="row"
              sx={{ alignItems: "center", justifyContent: "space-between" }}
            >
              <Typography variant="body2" color="textSecondary">
                {formatDate(createdAt)}
              </Typography>

              <Typography variant="body2" color="info">
                {category}
              </Typography>
              <StatusChip active={isPublic} />
            </Stack>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
