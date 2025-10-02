import type { CreateCourseDto } from "../dto";
import type { CreateCourse } from "../ui";

import { fileToBase64 } from "@/utils/image";

export const createCourseMapper = async (
  courseData: CreateCourse
): Promise<CreateCourseDto> => {
  const image = await fileToBase64(courseData.image);

  return {
    ...courseData,
    category: courseData.category === "Other" ? null : courseData.category,
    price: parseFloat(courseData.price),
    isPublic: courseData.isPublic === "true" ? true : false,
    image,
  };
};
