"use client";

import { useState } from "react";
import { Drawer, IconButton } from "@mui/material";
import { IconMenu2 } from "@tabler/icons-react";

import NavBar from "./NavBar";

export default function DrawerButton() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <>
      <IconButton onClick={() => setIsOpen(true)}>
        <IconMenu2 />
      </IconButton>
      <Drawer open={isOpen} onClose={() => setIsOpen(false)}>
        <NavBar showText onClickItem={() => setIsOpen(false)} />
      </Drawer>
    </>
  );
}
