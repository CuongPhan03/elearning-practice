import z from "zod";
import { CATEGORIES } from "@/constants";
import { summary } from "@/languages/en/summary";
import { t } from "@/utils/i18n";

export const baseCourseFormSchema = z.object({
  title: z
    .string()
    .min(1, summary.required(t("title")))
    .trim(),
  category: z.enum(CATEGORIES, { message: summary.required(t("category")) }),
  content: z
    .string()
    .min(1, summary.required(t("content")))
    .trim(),
  price: z
    .string()
    .min(1, summary.required("price"))
    .regex(/^\d+(\.\d{1,2})?$/, "Enter a valid number (max 2 decimals)")
    .refine((v) => Number(v) >= 0, {
      message: "Price must be a positive number",
    })
    .refine((v) => Number(v) <= 1000, {
      message: "Price must be less than 1000",
    }),
  isPublic: z.enum(["true", "false"]),
});
