"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Grid,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Stack,
  TextField,
} from "@mui/material";

import {
  createCourseSchema,
  CreateCourseSchemaData,
  updateCourseSchema,
} from "../_types/schema";

import { useCourseDraftStore } from "@/store";
import { CATEGORIES } from "@/constants";
import { summary } from "@/languages/en/summary";
import { t } from "@/utils/i18n";
import { fileToBase64 } from "@/utils/image";
import _ from "lodash";

import { BeforeUnload, ImageUpload, TextEditor } from "@/components/common";
type PropsType = {
  mode: "create" | "update";
  initialData?: Partial<CreateCourseSchemaData> & {
    previewImage?: string;
  };
  onSubmit: (data: CreateCourseSchemaData) => void;
};

export default function CourseForm({ mode, initialData, onSubmit }: PropsType) {
  const isUpdateMode = mode === "update";
  const router = useRouter();

  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(
      isUpdateMode ? updateCourseSchema : createCourseSchema
    ),
    defaultValues: {
      ..._.omit(initialData, "image"),
      image:
        initialData?.image instanceof File ? initialData?.image : undefined,
    },
  });

  const { setDraft, clearDraft } = useCourseDraftStore();

  useEffect(() => {
    let timerId: NodeJS.Timeout;
    if (!isUpdateMode) {
      timerId = setInterval(async () => {
        const formValues = getValues();
        const previewImage = formValues.image
          ? await fileToBase64(formValues.image)
          : undefined;
        setDraft({ ...formValues, previewImage });
      }, 5000);
    }
    return () => {
      isUpdateMode || clearInterval(timerId);
    };
  }, []);

  const handleCancel = () => {
    if (confirm(t("cancelAlert"))) {
      isUpdateMode || clearDraft();
      router.back();
    }
  };

  const onFormSubmit = (data: any) => {
    isUpdateMode || clearDraft();
    onSubmit(data);
  };

  return (
    <BeforeUnload>
      <Stack
        spacing={3}
        component="form"
        onSubmit={handleSubmit(onFormSubmit)}
        noValidate
      >
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label={t("title")}
                  error={!!errors.title}
                  helperText={errors.title?.message}
                  required
                />
              )}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Controller
              name="price"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label={t("price")}
                  type="number"
                  error={!!errors.price}
                  helperText={errors.price?.message}
                  required
                />
              )}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth required error={!!errors.category}>
                  <InputLabel>{t("category")}</InputLabel>
                  <Select {...field} label={t("category")}>
                    {CATEGORIES.map((category) => (
                      <MenuItem key={category} value={category}>
                        {category}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.category && (
                    <FormHelperText error>
                      {errors.category.message}
                    </FormHelperText>
                  )}
                </FormControl>
              )}
            />
          </Grid>

          <Grid size={{ xs: 12 }} sx={{ marginBottom: 1 }}>
            <Controller
              name="content"
              control={control}
              render={({ field }) => (
                <FormControl required fullWidth>
                  <FormLabel sx={{ marginBottom: 1 }} error={!!errors.content}>
                    {t("content")}
                  </FormLabel>
                  <TextEditor {...field} error={!!errors.content} />
                  {errors.content && (
                    <FormHelperText error>
                      {errors.content.message}
                    </FormHelperText>
                  )}
                </FormControl>
              )}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Controller
              name="image"
              control={control}
              render={({ field }) => (
                <FormControl required={!isUpdateMode} fullWidth>
                  <FormLabel
                    required
                    error={!!errors.image}
                    sx={{ marginBottom: 1 }}
                  >
                    {t("image")}
                  </FormLabel>
                  <ImageUpload
                    previewUrl={initialData?.previewImage}
                    disabled={field.disabled}
                    onChange={field.onChange}
                    error={!!errors.image}
                  />
                  {errors.image && (
                    <FormHelperText error>
                      {errors.image.message}
                    </FormHelperText>
                  )}
                </FormControl>
              )}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Controller
              name="isPublic"
              control={control}
              render={({ field }) => (
                <FormControl required>
                  <FormLabel>{t("visibility")}</FormLabel>
                  <RadioGroup row {...field}>
                    <FormControlLabel
                      value="true"
                      control={<Radio />}
                      label={t("public")}
                    />
                    <FormControlLabel
                      value="false"
                      control={<Radio />}
                      label={t("private")}
                    />
                  </RadioGroup>
                </FormControl>
              )}
            />
          </Grid>
        </Grid>

        <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
          <Button
            size="large"
            variant="outlined"
            color={isUpdateMode ? "warning" : "primary"}
            onClick={handleCancel}
          >
            {t("cancel")}
          </Button>
          <Button
            size="large"
            type="submit"
            variant="contained"
            color={isUpdateMode ? "warning" : "primary"}
          >
            {isUpdateMode
              ? summary.update(t("course"))
              : summary.create(t("course"))}
          </Button>
        </Stack>
      </Stack>
    </BeforeUnload>
  );
}
