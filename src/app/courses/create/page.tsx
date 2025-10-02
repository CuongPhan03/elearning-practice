"use client";

import { useEffect, useState } from "react";
import { Skeleton, Stack } from "@mui/material";

import type { CreateCourseSchemaData } from "../_types/schema";
import { useCreateCourse } from "@/hooks/courses";
import { useCourseDraftStore } from "@/store";
import { summary } from "@/languages/en/summary";
import { t } from "@/utils/i18n";

import { PageContainer } from "@/components/layouts/main-layout";
import { CourseForm } from "@/app/courses/_components";
import { PageSkeleton } from "@/components/common";

export default function CreateCoursePage() {
  const createCourse = useCreateCourse();
  const draft = useCourseDraftStore((state) => state.getDraft)();

  const [loading, setLoading] = useState<boolean>(true);

  const handleCreateCourse = (courseData: CreateCourseSchemaData) =>
    createCourse(courseData);

  useEffect(() => {
    typeof window !== "undefined" && setLoading(false);
  }, []);

  console.log(draft?.image);

  return (
    <PageContainer title={summary.create(t("course"))}>
      {loading ? (
        <PageSkeleton />
      ) : (
        <CourseForm
          mode="create"
          initialData={{
            title: draft?.title ?? "",
            category: draft?.category ?? "",
            content: draft?.content ?? "",
            price: draft?.price ?? "",
            isPublic: draft?.isPublic ?? "true",
            image: draft?.image,
            previewImage: draft?.previewImage,
          }}
          onSubmit={handleCreateCourse}
        />
      )}
    </PageContainer>
  );
}
