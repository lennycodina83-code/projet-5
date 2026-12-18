import { z } from "zod";

export const idSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,100}$/);

export const postSchema = z.object({
  topicId: idSchema,
  title: z.string().trim().min(1),
  content: z.string().trim().min(1),
});

export const commentSchema = z.string().trim().min(1);
