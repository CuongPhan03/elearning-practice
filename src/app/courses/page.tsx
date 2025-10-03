"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  Pagination,
  Stack,
  useMediaQuery,
} from "@mui/material";
import InfiniteScroll from "react-infinite-scroll-component";
import { IconPlus } from "@tabler/icons-react";

import type { PaginationType, SortType, ViewType } from "@/types/common";
import type { Course } from "./_types/ui";
import { useCourseStore } from "@/store";
import { PAGE_LIMIT, PATH, SORT_TYPE, VIEW_TYPE } from "@/constants";
import { t } from "@/utils/i18n";

import { PageContainer } from "@/components/layouts/main-layout";
import { SearchInput } from "@/components/common";
import {
  CoursesGrid,
  CoursesTable,
  SortButtons,
  ViewToggle,
} from "./_components";
import _ from "lodash";

export default function CoursesPage() {
  const [searchText, setSearchText] = useState<string>();
  const [sort, setSort] = useState<{ title: SortType; createdAt: SortType }>({
    title: SORT_TYPE.NONE,
    createdAt: SORT_TYPE.NONE,
  });
  const [pagination, setPagination] = useState<PaginationType>({
    page: 1,
    limit: PAGE_LIMIT,
  });
  useEffect(() => {
    setPagination({ page: 1, limit: PAGE_LIMIT });
  }, [searchText, sort]);

  const { data, count, numPages } = useCourseStore((state) => state.getCourses)(
    searchText,
    sort,
    pagination
  );
  const [courses, setCourses] = useState<Course[]>();

  useEffect(() => {
    setPagination({ page: 1, limit: PAGE_LIMIT });
    setCourses(data);
  }, [count]);

  useEffect(() => {
    if (!_.isEqual(data, courses)) {
      if (pagination.page === 1) setCourses(data);
      else setCourses((prev) => _.uniqBy([...(prev ?? []), ...data], "id"));
    }
  }, [searchText, sort, pagination.page]);

  const [viewType, setViewType] = useState<ViewType>(VIEW_TYPE.GRID);
  const isDownSm = useMediaQuery((theme) => theme.breakpoints.down("sm"));
  useEffect(() => {
    isDownSm && setViewType(VIEW_TYPE.GRID);
  }, [isDownSm]);

  const Page = (coursesList: ReactNode) => (
    <PageContainer
      title={t("allCourses")}
      right={
        <Button
          variant="contained"
          component={Link}
          href={PATH.CREATE_COURSE}
          startIcon={<IconPlus size={20} />}
        >
          {t("newCourse")}
        </Button>
      }
    >
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <SearchInput onChange={setSearchText} />
        </Grid>
        <Grid sx={{ marginLeft: "auto" }}>
          <Stack direction="row" spacing={2}>
            <SortButtons value={sort} onChange={setSort} />
            {isDownSm || (
              <ViewToggle viewType={viewType} onChange={setViewType} />
            )}
          </Stack>
        </Grid>
      </Grid>
      {coursesList}
    </PageContainer>
  );

  if (!data || !courses) return null;

  return viewType === VIEW_TYPE.GRID ? (
    <InfiniteScroll
      dataLength={courses.length}
      height="100%"
      style={{ overflowY: "visible", paddingBottom: 10 }}
      next={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
      hasMore={pagination.page < numPages}
      loader={
        <Box sx={{ textAlign: "center", marginTop: -5 }}>
          <CircularProgress size={30} />
        </Box>
      }
    >
      {Page(<CoursesGrid courses={courses} />)}
    </InfiniteScroll>
  ) : (
    Page(
      <>
        <CoursesTable courses={data} />
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Pagination
            color="primary"
            count={numPages}
            page={pagination.page}
            onChange={(_, value) =>
              setPagination((prev) => ({ ...prev, page: value }))
            }
          />
        </Box>
      </>
    )
  );
}
