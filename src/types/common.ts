import { LOCALE, VIEW_TYPE, SORT_TYPE } from "@/constants";

export type Locale = `${LOCALE}`;
export type ViewType = `${VIEW_TYPE}`;
export type SortType = `${SORT_TYPE}`;

export type PaginationType = {
  page: number;
  limit: number;
};

export type PaginatedData<T> = {
  count: number;
  numPages: number;
  data: T[];
};
