import { useRouter } from "next/navigation";
import { useCourseStore } from "@/store";

import type { UpdateCourse } from "@/app/courses/_types/ui";
import { updateCourseMapper } from "@/app/courses/_types/mapper";
import { useNotifications } from "../common";

import _ from "lodash";

export const useUpdateCourse = () => {
  const router = useRouter();
  const { updateCourse, getCourseById } = useCourseStore.getState();
  const { notifySuccess, notifyError } = useNotifications();

  const handleUpdateCourse = async (
    courseId: number,
    courseData: UpdateCourse
  ) => {
    try {
      const initialCourseData = getCourseById(+courseId);
      if (
        !_.isEqual(
          _.omit(initialCourseData, "image"),
          _.omit(courseData, "image")
        ) ||
        courseData.image instanceof String
      ) {
        const newCourseData = await updateCourseMapper(courseData);
        if (!courseData.image) newCourseData.image = initialCourseData?.image;
        updateCourse(courseId, newCourseData);
      }

      notifySuccess("Course update successfully!");
      router.back();
    } catch (error) {
      notifyError("Failed to update course. Please try again.");
    }
  };

  return handleUpdateCourse;
};
