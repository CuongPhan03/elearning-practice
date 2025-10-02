"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import type { Course } from "../_types/ui";
import { PATH } from "@/constants";
import { t } from "@/utils/i18n";
import { formatDate } from "@/utils/datetime";

import StatusChip from "./StatusChip";
import UpdateButton from "./UpdateButton";
import DeleteButton from "./DeleteButton";

type PropsType = {
  courses: Course[];
};

export default function CoursesTable({ courses }: PropsType) {
  const theme = useTheme();
  const primaryColor = theme.palette.primary.main;

  const isUpMd = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead sx={{ backgroundColor: `${primaryColor}11` }}>
          <TableRow>
            <TableCell sx={{ fontWeight: 600 }}>{t("image")}</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>{t("title")}</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>{t("price")}</TableCell>
            {isUpMd && (
              <>
                <TableCell sx={{ fontWeight: 600 }}>{t("category")}</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>
                  {t("visibility")}
                </TableCell>
              </>
            )}
            <TableCell sx={{ fontWeight: 600 }}>{t("createdAt")}</TableCell>
            <TableCell align="center" sx={{ fontWeight: 600 }}>
              {t("actions")}
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {courses.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7}>
                <Typography
                  color="textSecondary"
                  sx={{ textAlign: "center", margin: 2 }}
                >
                  {t("noData")}
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            courses.map((course, index) => (
              <TableRow
                key={index}
                hover
                sx={{ "&:last-child td": { border: 0 } }}
              >
                <TableCell sx={{ width: "max(9vw, 100px)" }}>
                  <Image
                    src={course.image}
                    alt="Course image"
                    style={{
                      width: "max(9vw, 100px)",
                      objectFit: "cover",
                      borderRadius: 8,
                    }}
                    height={100}
                    width={150}
                  />
                </TableCell>
                <TableCell>
                  <Link href={PATH.COURSE_DETAIL(course.id)}>
                    <Typography
                      color="primary"
                      sx={{
                        fontWeight: 600,
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                      }}
                    >
                      {course.title}
                    </Typography>
                  </Link>
                </TableCell>
                <TableCell>
                  <Typography
                    color={course.price === 0 ? "textDisabled" : undefined}
                  >
                    {course.price === 0 ? t("free") : `$${course.price}`}
                  </Typography>
                </TableCell>
                {isUpMd && (
                  <>
                    <TableCell>
                      <Typography variant="body2" color="info">
                        {course.category}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <StatusChip active={course.isPublic} />
                    </TableCell>
                  </>
                )}
                <TableCell>
                  <Typography variant="body2" color="textSecondary">
                    {formatDate(course.createdAt)}
                  </Typography>
                </TableCell>
                <TableCell width={110} align="center">
                  <UpdateButton courseId={course.id} />
                  <DeleteButton courseId={course.id} />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
