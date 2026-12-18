"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/features/auth/auth.service";
import { subscribeToTopic, unsubscribeFromTopic } from "./subscription.service";

const topicIdSchema = z.string().trim().min(1).max(100);

export type SubscriptionState = { error?: string };

/** Abonne le compte courant, puis actualise les listes de thèmes. */
export async function subscribe(
  _previousState: SubscriptionState,
  formData: FormData,
): Promise<SubscriptionState> {
  const user = await requireCurrentUser();
  const topicId = topicIdSchema.safeParse(formData.get("topicId"));
  if (!topicId.success) {
    return { error: "Sélectionne un thème valide." };
  }

  try {
    if (!(await subscribeToTopic(user.id, topicId.data))) {
      return { error: "Ce thème est introuvable." };
    }
  } catch {
    return { error: "L’abonnement est momentanément indisponible." };
  }

  revalidatePath("/topics");
  revalidatePath("/profile");
  revalidatePath("/");
  return {};
}

/** Désabonne le compte courant, puis actualise les listes de thèmes. */
export async function unsubscribe(
  _previousState: SubscriptionState,
  formData: FormData,
): Promise<SubscriptionState> {
  const user = await requireCurrentUser();
  const topicId = topicIdSchema.safeParse(formData.get("topicId"));
  if (!topicId.success) {
    return { error: "Sélectionne un thème valide." };
  }

  try {
    await unsubscribeFromTopic(user.id, topicId.data);
  } catch {
    return { error: "Le désabonnement est momentanément indisponible." };
  }

  revalidatePath("/profile");
  revalidatePath("/topics");
  revalidatePath("/");
  return {};
}
