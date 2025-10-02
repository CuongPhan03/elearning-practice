import { Skeleton, Stack } from "@mui/material";

export default function PageSkeleton() {
  return (
    <Stack spacing={2}>
      <Skeleton variant="rounded" width="40%" height={40} />
      <Skeleton variant="rounded" width="80%" height={40} />
      <Skeleton variant="rounded" width="60%" height={40} />
      <Skeleton variant="rounded" width="100%" height={200} />
    </Stack>
  );
}
