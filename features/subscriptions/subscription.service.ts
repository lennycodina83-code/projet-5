import "server-only";

import { prisma } from "@/lib/prisma";

/** Liste tous les thèmes avec l’état d’abonnement du compte courant. */
export async function getTopics(userId: string) {
  const topics = await prisma.topic.findMany({
    orderBy: { title: "asc" },
    include: { subscriptions: { where: { userId }, select: { topicId: true } } },
  });

  return topics.map(({ subscriptions, ...topic }) => ({
    ...topic,
    isSubscribed: subscriptions.length > 0,
  }));
}

/** Liste les thèmes suivis par le compte courant. */
export async function getSubscribedTopics(userId: string) {
  return prisma.topic.findMany({
    where: { subscriptions: { some: { userId } } },
    orderBy: { title: "asc" },
  });
}

/** Enregistre une seule fois le lien entre un compte et un thème existant. */
export async function subscribeToTopic(userId: string, topicId: string) {
  const topic = await prisma.topic.findUnique({
    where: { id: topicId },
    select: { id: true },
  });
  if (!topic) {
    return false;
  }

  await prisma.subscription.createMany({
    data: { userId, topicId },
    skipDuplicates: true,
  });
  return true;
}

/** Retire uniquement l’abonnement du compte courant au thème indiqué. */
export async function unsubscribeFromTopic(userId: string, topicId: string) {
  await prisma.subscription.deleteMany({ where: { userId, topicId } });
}
