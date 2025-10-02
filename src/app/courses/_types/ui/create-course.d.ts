import type { CreateCourseSchemaData } from "../schema";

export type CreateCourse = CreateCourseSchemaData & {
  createdAt: string;
};
