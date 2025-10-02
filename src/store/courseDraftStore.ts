import { create } from "zustand";
import { persist } from "zustand/middleware";

import { UpdateCourseSchemaData } from "@/app/courses/_types/schema";
import { DRAFT_EXPIRE_TIME } from "@/constants";
import { base64ToFile } from "@/utils/image";

type StorageDraft = Partial<UpdateCourseSchemaData & { previewImage: string }>;

type DraftState = {
  draft: StorageDraft | null;
  lastUpdated: number | null;
  setDraft: (data: StorageDraft) => void;
  clearDraft: () => void;
  getDraft: () => StorageDraft | null;
};

export const useCourseDraftStore = create<DraftState>()(
  persist(
    (set, get) => ({
      draft: null,
      lastUpdated: null,

      setDraft: (data) => set({ draft: data, lastUpdated: Date.now() }),
      clearDraft: () => set({ draft: null, lastUpdated: null }),

      getDraft: () => {
        const { draft, lastUpdated } = get();
        if (lastUpdated && Date.now() - lastUpdated > DRAFT_EXPIRE_TIME) {
          set({ draft: null, lastUpdated: null });
          return null;
        }
        return {
          ...draft,
          image: draft?.previewImage
            ? base64ToFile(draft?.previewImage, draft?.title ?? "image")
            : undefined,
        };
      },
    }),
    { name: "course-draft-storage" }
  )
);
