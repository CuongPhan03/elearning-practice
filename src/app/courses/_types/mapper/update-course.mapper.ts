import type { UpdateCourseDto } from "../dto";
import type { UpdateCourse } from "../ui";
import { fileToBase64 } from "@/utils/image";

export const updateCourseMapper = async (
  courseData: UpdateCourse
): Promise<UpdateCourseDto> => {
  const image =
    courseData.image instanceof File
      ? await fileToBase64(courseData.image)
      : courseData.image;
  return {
    ...courseData,
    category: courseData.category === "Other" ? null : courseData.category,
    price: courseData.price ? parseFloat(courseData.price) : undefined,
    isPublic: courseData.isPublic === "true" ? true : false,
    image,
  };
};
