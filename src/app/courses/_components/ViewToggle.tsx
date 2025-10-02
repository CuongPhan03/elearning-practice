import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import { IconGridDots, IconList } from "@tabler/icons-react";

import type { ViewType } from "@/types/common";
import { VIEW_TYPE } from "@/constants";

type PropsType = {
  viewType?: ViewType;
  onChange?: (value: ViewType) => void;
};

export default function ViewToggle(props: PropsType) {
  const { viewType = VIEW_TYPE.GRID, onChange } = props;

  return (
    <ToggleButtonGroup
      size="small"
      color="primary"
      exclusive
      value={viewType}
      onChange={(_, value) => onChange?.(value)}
    >
      <ToggleButton value={VIEW_TYPE.GRID}>
        <IconGridDots size={20} />
      </ToggleButton>
      <ToggleButton value={VIEW_TYPE.TABLE}>
        <IconList size={20} />
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
