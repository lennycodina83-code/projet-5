"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireCurrentUser } from "@/features/auth/auth.service";
import { Prisma } from "@/generated/prisma/client";
import { createComment, createPost } from "./post.service";
import { commentSchema, idSchema, postSchema } from "./post.validation";

export type PostState = {
  error?: string;
  values?: { topicId: string; title: string; content: string };
};
export type CommentState = { error?: string; content?: string };

/** Vérifie le thème et le texte avant de publier au nom du compte connecté. */
export async function publishPost(_state: PostState, formData: FormData): Promise<PostState> {
  const user = await requireCurrentUser();
  const topicId = formData.get("topicId");
  const title = formData.get("title");
  const content = formData.get("content");
  const values = {
    topicId: typeof topicId === "string" ? topicId : "",
    title: typeof title === "string" ? title : "",
    content: typeof content === "string" ? content : "",
  };
  const result = postSchema.safeParse(values);
  if (!result.success) {
    return { error: "Choisis un thème, puis renseigne le titre et le contenu.", values };
  }

  let post;
  try {
    post = await createPost(user.id, result.data);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
      return { error: "Le thème sélectionné est introuvable.", values };
    }
    return { error: "La publication est momentanément indisponible.", values };
  }

  revalidatePath("/");
  redirect(`/articles/${post.id}`);
}

/** Vérifie la session et l’article, puis ajoute un commentaire à cet article. */
export async function publishComment(
  postId: string,
  _state: CommentState,
  formData: FormData,
): Promise<CommentState> {
  const user = await requireCurrentUser();
  const content = formData.get("content");
  const result = commentSchema.safeParse(content);
  if (!result.success) {
    return { error: "Écris un commentaire avant de l’envoyer." };
  }
  if (!idSchema.safeParse(postId).success) {
    return { error: "Cet article est introuvable.", content: result.data };
  }

  try {
    await createComment(user.id, postId, result.data);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2003") {
      return { error: "Cet article est introuvable.", content: result.data };
    }
    return { error: "L’envoi est momentanément indisponible.", content: result.data };
  }

  revalidatePath(`/articles/${postId}`);
  return {};
}
