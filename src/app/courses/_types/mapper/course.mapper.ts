import type { CourseDto } from "../dto";
import type { Course } from "../ui";

export const courseMapper = (courseDto: CourseDto): Course => ({
  ...courseDto,
  category: courseDto.category ?? "Other",
});
