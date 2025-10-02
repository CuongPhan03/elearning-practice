import type { PropsWithChildren, ReactNode } from "react";

import { Box, Stack, Typography } from "@mui/material";

type PropsType = PropsWithChildren<{
  title: string;
  right?: ReactNode;
}>;

export default function PageContainer({ title, right, children }: PropsType) {
  return (
    <Box
      sx={{
        paddingX: "4vw",
        paddingTop: 3,
        paddingBottom: 10,
        flex: 1,
        overflowY: "auto",
      }}
    >
      <Stack spacing={3}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" fontWeight={600}>
            {title}
          </Typography>
          {right}
        </Stack>
        {children}
      </Stack>
    </Box>
  );
}
