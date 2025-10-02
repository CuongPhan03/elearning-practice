import { useRouter } from "next/navigation";
import { useCourseStore } from "@/store";

import { useNotifications } from "../common";
import { PATH } from "@/constants";

export const useDeleteCourse = () => {
  const router = useRouter();
  const { deleteCourse } = useCourseStore.getState();
  const { notifySuccess, notifyError } = useNotifications();

  const handleDeleteCourse = (courseId: number) => {
    try {
      deleteCourse(courseId);
      notifySuccess("Delete course successfully!");
      router.replace(PATH.COURSES);
    } catch (error) {
      notifyError("Failed to delete course. Please try again.");
    }
  };

  return handleDeleteCourse;
};
