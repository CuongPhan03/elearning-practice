"use client";

import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import { Box, Stack, Typography, Divider, Grid, Button } from "@mui/material";

import { useCourseStore } from "@/store";
import { t } from "@/utils/i18n";

import { PageContainer } from "@/components/layouts/main-layout";
import { JsxParser } from "@/components/common";
import { StatusChip, ActionSpeedDial } from "@/app/courses/_components";

export default function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = useCourseStore((state) => state.getCourseById)(+courseId);

  if (!course) return notFound();

  return (
    <PageContainer
      title={course.title}
      right={<ActionSpeedDial courseId={course.id} />}
    >
      <Grid container spacing={5}>
        <Grid size={{ xs: 12, md: 7, lg: 8 }}>
          <Stack spacing={4} sx={{ marginTop: -3 }}>
            <Stack direction="row" spacing={3} sx={{ alignItems: "center" }}>
              <StatusChip active={course.isPublic} />
              <Stack direction="row" spacing={1}>
                <Typography variant="body2">{t("category")}:</Typography>
                <Typography variant="body2" color="info">
                  {course.category}
                </Typography>
              </Stack>
            </Stack>

            <Divider />

            <Stack spacing={2}>
              <Typography variant="h6" fontWeight={600}>
                {t("content")}
              </Typography>
              <Box sx={{ color: "textSecondary" }}>
                <JsxParser htmlString={course.content} />
              </Box>
            </Stack>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 5, lg: 4 }}>
          <Stack spacing={3}>
            <Image
              src={course.image}
              alt="Course image"
              style={{
                width: "100%",
                height: 200,
                objectFit: "cover",
                borderRadius: 10,
              }}
              height={300}
              width={500}
            />
            <Stack spacing={2} sx={{ paddingX: 6, textAlign: "center" }}>
              <Typography
                variant="h5"
                fontWeight={600}
                color={course.price === 0 ? "textDisabled" : "primary"}
              >
                {course.price === 0 ? t("free") : `$${course.price}`}
              </Typography>
              <Button fullWidth size="large" variant="contained">
                Register
              </Button>
            </Stack>
          </Stack>
        </Grid>
      </Grid>
    </PageContainer>
  );
}
