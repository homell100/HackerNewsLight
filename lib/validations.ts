import { z } from "zod";

export const createPostSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be at most 100 characters"),
  url: z.string().url("Please enter a valid URL"),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;