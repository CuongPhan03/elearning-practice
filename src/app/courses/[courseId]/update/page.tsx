"use client";

import { notFound, useParams } from "next/navigation";

import type { UpdateCourseSchemaData } from "@/app/courses/_types/schema";
import { useUpdateCourse } from "@/hooks/courses";
import { useCourseStore } from "@/store";
import { summary } from "@/languages/en/summary";
import { t } from "@/utils/i18n";

import { PageContainer } from "@/components/layouts/main-layout";
import { CourseForm } from "@/app/courses/_components";

export default function UpdateCoursePage() {
  const { courseId } = useParams<{ courseId: string }>();

  const updateCourse = useUpdateCourse();
  const initialData = useCourseStore((state) => state.getCourseById)(+courseId);

  const handleUpdateCourse = (courseData: UpdateCourseSchemaData) =>
    updateCourse(+courseId, courseData);

  if (!initialData) return notFound();

  return (
    <PageContainer title={summary.update(t("course"))}>
      <CourseForm
        mode="update"
        initialData={{
          ...initialData,
          price: initialData?.price?.toString() ?? "",
          isPublic: initialData?.isPublic === false ? "false" : "true",
          image: undefined,
          previewImage: initialData.image,
        }}
        onSubmit={handleUpdateCourse}
      />
    </PageContainer>
  );
}
