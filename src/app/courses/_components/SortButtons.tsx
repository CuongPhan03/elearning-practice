import { useState } from "react";
import { Box, ToggleButton, ToggleButtonGroup } from "@mui/material";
import {
  IconArrowsSort,
  IconArrowNarrowUp,
  IconArrowNarrowDown,
} from "@tabler/icons-react";

import type { SortType } from "@/types/common";
import type { CourseSortType } from "../_types/ui";
import { SORT_TYPE } from "@/constants";
import { t } from "@/utils/i18n";

type PropsType = {
  value?: CourseSortType;
  onChange?: (value: CourseSortType) => void;
};

export default function SortButtons(props: PropsType) {
  const {
    value = { title: SORT_TYPE.NONE, createdAt: SORT_TYPE.NONE },
    onChange,
  } = props;

  const [activeFields, setActiveFields] = useState<string[]>([]);

  const handleClick = (field: "title" | "createdAt") => {
    if (value[field] === SORT_TYPE.DESC)
      setActiveFields((prev) => prev.filter((f) => f !== field));
    else if (value[field] === SORT_TYPE.NONE)
      setActiveFields((prev) => [...prev, field]);
    onChange?.({ ...value, [field]: getNextSort(value[field]) });
  };

  return (
    <ToggleButtonGroup
      color="primary"
      exclusive
      value={activeFields}
      size="small"
    >
      <ToggleButton
        value="title"
        onClick={() => handleClick("title")}
        sx={{ gap: 0.5 }}
      >
        <Box component={getIcon(value.title)} size={21} />
        {t("title")}
      </ToggleButton>
      <ToggleButton
        value="createdAt"
        onClick={() => handleClick("createdAt")}
        sx={{ gap: 0.5 }}
      >
        <Box component={getIcon(value.createdAt)} size={20} />
        {t("createdAt")}
      </ToggleButton>
    </ToggleButtonGroup>
  );
}

const getIcon = (sortType?: SortType) =>
  sortType === SORT_TYPE.ASC
    ? IconArrowNarrowUp
    : sortType === SORT_TYPE.DESC
    ? IconArrowNarrowDown
    : IconArrowsSort;

const getNextSort = (sortType?: SortType): SortType | undefined =>
  sortType === SORT_TYPE.ASC
    ? SORT_TYPE.DESC
    : sortType === SORT_TYPE.DESC
    ? SORT_TYPE.NONE
    : SORT_TYPE.ASC;
