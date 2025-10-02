import { useMemo, useState } from "react";
import { InputAdornment, OutlinedInput } from "@mui/material";
import { IconSearch, IconX } from "@tabler/icons-react";
import debounce from "lodash/debounce";

import { t } from "@/utils/i18n";

type PropsType = {
  onChange?: (value: string) => void;
};

export default function SearchInput({ onChange }: PropsType) {
  const [searchText, setSearchText] = useState<string>("");

  const handleChange = (value: string) => {
    setSearchText(value);
    debouncedSearch(value);
  };

  const debouncedSearch = useMemo(
    () => debounce((value: string) => onChange?.(value), 1000),
    []
  );

  return (
    <OutlinedInput
      size="small"
      fullWidth
      placeholder={t("search")}
      startAdornment={
        <InputAdornment position="start">
          <IconSearch size={20} />
        </InputAdornment>
      }
      endAdornment={
        searchText && (
          <InputAdornment position="end">
            <IconX
              size={20}
              onClick={() => handleChange("")}
              style={{ cursor: "pointer" }}
            />
          </InputAdornment>
        )
      }
      value={searchText}
      onChange={(e) => handleChange(e.target.value)}
    />
  );
}
