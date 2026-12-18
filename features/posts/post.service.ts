import "server-only";

import { prisma } from "@/lib/prisma";

const author = { select: { name: true, displayUsername: true } } as const;

/**
 * Lit les articles des thèmes suivis dans l’ordre demandé.
 * L’identifiant départage les articles publiés à la même date.
 */
export async function getFeed(userId: string, order: "asc" | "desc") {
  return prisma.post.findMany({
    where: { topic: { subscriptions: { some: { userId } } } },
    orderBy: [{ createdAt: order }, { id: order }],
    select: { id: true, title: true, content: true, createdAt: true, author },
  });
}

/** Lit un article et ses commentaires. La page vérifie la session avant cet appel. */
export async function getPost(id: string) {
  return prisma.post.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      content: true,
      createdAt: true,
      author,
      topic: { select: { title: true } },
      comments: {
        orderBy: [{ createdAt: "asc" }, { id: "asc" }],
        select: { id: true, content: true, createdAt: true, author },
      },
    },
  });
}

/** Fournit la liste des thèmes du formulaire de création. */
export async function getPostTopics() {
  return prisma.topic.findMany({
    orderBy: { title: "asc" },
    select: { id: true, title: true },
  });
}

/** Ajoute un article au nom du compte transmis par le controller. */
export async function createPost(
  authorId: string,
  { topicId, title, content }: { topicId: string; title: string; content: string },
) {
  return prisma.post.create({
    data: { authorId, topicId, title, content },
    select: { id: true },
  });
}

/** Ajoute un commentaire à l’article ciblé. */
export async function createComment(authorId: string, postId: string, content: string) {
  await prisma.comment.create({ data: { authorId, postId, content } });
}
