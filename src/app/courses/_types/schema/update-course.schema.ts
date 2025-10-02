import z from "zod";
import { baseCourseFormSchema } from "./base-course-form.schema";

export const updateCourseSchema = baseCourseFormSchema.extend({
  image: z.instanceof(File).optional(),
});

export type UpdateCourseSchemaData = z.infer<typeof updateCourseSchema>;
