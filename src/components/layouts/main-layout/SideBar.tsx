"use client";

import { useMediaQuery } from "@mui/material";

import NavBar from "./NavBar";

export default function SideBar() {
  const isUpSm = useMediaQuery((theme) => theme.breakpoints.up("sm"));
  const isUpMd = useMediaQuery((theme) => theme.breakpoints.up("md"));

  return isUpSm ? <NavBar showText={isUpMd} /> : null;
}
