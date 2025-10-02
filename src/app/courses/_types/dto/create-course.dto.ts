import { CourseDto } from ".";
export type CreateCourseDto = Omit<CourseDto, "id" | "image" | "createdAt"> & {
  image: string;
  createdAt: string;
};
