import dayjs from "dayjs";
import { DATE_FORMAT_UI } from "@/constants";

export const formatDate = (
  date: Date | string,
  format: string = DATE_FORMAT_UI
) => dayjs(date).format(format);
