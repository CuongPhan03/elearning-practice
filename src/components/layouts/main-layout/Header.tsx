"use client";

import Image from "next/image";
import { Stack, Typography, useMediaQuery } from "@mui/material";
import DrawerButton from "./DrawerButton";

export default function Header() {
  const isDownSm = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  return (
    <Stack
      direction="row"
      sx={{
        paddingX: 2,
        paddingY: 1,
        alignItems: "center",
        gap: 2,
      }}
    >
      {isDownSm && <DrawerButton />}
      <Stack direction="row" spacing={2} alignItems="center">
        <Image src="/images/logo.png" width={40} height={40} alt="logo" />
        {isDownSm || (
          <Typography variant="h6" fontWeight={600}>
            Course Management
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}
