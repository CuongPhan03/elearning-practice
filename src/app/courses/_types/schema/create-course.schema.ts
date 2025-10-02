import z from "zod";
import { baseCourseFormSchema } from "./base-course-form.schema";
import { summary } from "@/languages/en/summary";
import { t } from "@/utils/i18n";

export const createCourseSchema = baseCourseFormSchema.extend({
  image: z.instanceof(File, { message: summary.required(t("image")) }),
});

export type CreateCourseSchemaData = z.infer<typeof createCourseSchema>;
