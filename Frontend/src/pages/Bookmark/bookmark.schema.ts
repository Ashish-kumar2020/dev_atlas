
import { z } from "zod";

export const bookmarkSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  bookmark_link: z.string().trim().url("Enter a valid URL"),
  category_name: z
    .string()
    .trim()
    .min(1, "Tag is required")
    .max(50, "Tag cannot exceed 50 characters"),
});

export type BookmarkFormData = z.infer<typeof bookmarkSchema>;
