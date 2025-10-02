import { Box, Divider, Stack } from "@mui/material";

import Header from "./Header";
import SideBar from "./SideBar";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Box>
      <Stack sx={{ height: "100vh" }} divider={<Divider />}>
        <Header />
        <Stack direction="row" sx={{ overflow: "hidden", flex: 1 }}>
          <SideBar />
          {children}
        </Stack>
      </Stack>
    </Box>
  );
}
