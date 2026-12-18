import "server-only";

import { headers } from "next/headers";
import { auth } from "@/features/auth/auth.service";
import { prisma } from "@/lib/prisma";

/** Met à jour le pseudo du compte authentifié par Better Auth. */
export async function saveUsername(username: string) {
  await auth.api.updateUser({
    headers: await headers(),
    body: { username, displayUsername: username, name: username },
  });
}

/** Demande le changement d’e-mail et vérifie l’adresse réellement enregistrée. */
export async function saveEmail(userId: string, email: string) {
  await auth.api.changeEmail({
    headers: await headers(),
    body: { newEmail: email },
  });

  // Better Auth peut renvoyer le même statut pour une adresse déjà utilisée.
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { email: true },
  });
  return user?.email === email;
}

/** Fait vérifier le mot de passe actuel et hacher le nouveau par Better Auth. */
export async function savePassword(currentPassword: string, newPassword: string) {
  await auth.api.changePassword({
    headers: await headers(),
    body: { currentPassword, newPassword },
  });
}
