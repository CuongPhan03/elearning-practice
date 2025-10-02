import Image from "next/image";
import { useRef, useState } from "react";
import { Box, Typography, useTheme } from "@mui/material";

type PropsType = {
  previewUrl?: string;
  onChange: (file: File | null) => void;
  disabled?: boolean;
  error?: boolean;
};

export default function ImageUpload(props: PropsType) {
  const { previewUrl, onChange, disabled, error } = props;

  const theme = useTheme();
  const hoverColor = theme.palette.action.hover;
  const primaryColor = theme.palette.primary.main;
  const errorColor = theme.palette.error.main;
  const borderColor = theme.palette.divider;

  const inputRef = useRef<HTMLInputElement | null>(null);
  const [localPreview, setLocalPreview] = useState<string | undefined>(
    previewUrl
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setLocalPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else setLocalPreview(undefined);
    onChange(file);
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="flex-start" gap={1}>
      <input
        ref={inputRef}
        disabled={disabled}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      <Box
        onClick={() => inputRef.current?.click()}
        sx={{
          width: "100%",
          height: 250,
          border: "2px dashed",
          borderColor: disabled
            ? `${borderColor} !important`
            : error
            ? `${errorColor}99 !important`
            : borderColor,
          borderRadius: 2,
          overflow: "hidden",
          display: "flex",
          cursor: disabled ? "default" : "pointer",
          backgroundColor: hoverColor,
          "&:hover": { borderColor: primaryColor },
          transition: "0.2s",
        }}
      >
        <Box sx={{ margin: "auto" }}>
          {localPreview ? (
            <Image
              src={localPreview}
              alt="Preview"
              width={350}
              height={250}
              style={{
                width: "100%",
                objectFit: "contain",
                objectPosition: "center",
              }}
            />
          ) : (
            <Typography variant="body1" color="text.secondary">
              Click to upload
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
}
