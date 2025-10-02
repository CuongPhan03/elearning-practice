import { SortType } from "@/types/common";

export * from "./course";
export * from "./create-course";
export * from "./update-course";

export type CourseSortType = {
  title?: SortType;
  createdAt?: SortType;
};
