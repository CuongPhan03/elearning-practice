"use client";

import { Grid, Typography } from "@mui/material";

import type { Course } from "../_types/ui";
import { t } from "@/utils/i18n";

import CourseCard from "./CourseCard";

type PropsType = {
  courses: Course[];
};

export default function CoursesGrid({ courses }: PropsType) {
  return courses.length === 0 ? (
    <Typography
      color="textSecondary"
      sx={{ textAlign: "center", paddingTop: 1 }}
    >
      {t("noData")}
    </Typography>
  ) : (
    <Grid container spacing={{ xs: 2, md: 3 }}>
      {courses.map((course, index) => (
        <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
          <CourseCard {...course} />
        </Grid>
      ))}
    </Grid>
  );
}
