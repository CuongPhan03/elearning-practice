import { useRouter } from "next/navigation";
import { useCourseStore } from "@/store";

import type { CreateCourse } from "@/app/courses/_types/ui";
import { createCourseMapper } from "@/app/courses/_types/mapper";
import { useNotifications } from "../common";

import { DATE_FORMAT_DTO } from "@/constants";
import { formatDate } from "@/utils/datetime";

export const useCreateCourse = () => {
  const router = useRouter();
  const { createCourse } = useCourseStore.getState();
  const { notifySuccess, notifyError } = useNotifications();

  const handleCreateCourse = async (
    courseData: Omit<CreateCourse, "createdAt">
  ) => {
    try {
      createCourse(
        await createCourseMapper({
          ...courseData,
          createdAt: formatDate(new Date(), DATE_FORMAT_DTO),
        })
      );
      notifySuccess("Course created successfully!");
      router.back();
    } catch (error) {
      notifyError("Failed to create course. Please try again.");
    }
  };

  return handleCreateCourse;
};
