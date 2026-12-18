"use server";

import { isAPIError } from "better-auth/api";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireCurrentUser } from "@/features/auth/auth.service";
import { emailSchema, passwordSchema, usernameSchema } from "@/features/auth/auth.validation";
import { saveEmail, savePassword, saveUsername } from "./profile.service";

export type ProfileState = { error?: string; success?: string };

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Renseigne ton mot de passe actuel.").max(128),
  newPassword: passwordSchema,
});

/** Valide le nouveau pseudo et le transmet au service du profil. */
export async function updateUsername(
  _previousState: ProfileState,
  formData: FormData,
): Promise<ProfileState> {
  await requireCurrentUser();
  const username = usernameSchema.safeParse(formData.get("username"));
  if (!username.success) {
    return { error: username.error.issues[0].message };
  }

  try {
    await saveUsername(username.data);
  } catch (error) {
    if (isAPIError(error) && error.body?.code === "USERNAME_IS_ALREADY_TAKEN") {
      return { error: "Ce pseudo est déjà utilisé." };
    }
    return { error: "La modification du pseudo est momentanément indisponible." };
  }

  revalidatePath("/profile");
  revalidatePath("/");
  return { success: "Pseudo enregistré." };
}

/** Enregistre l’e-mail du compte identifié par la session courante. */
export async function updateEmail(
  _previousState: ProfileState,
  formData: FormData,
): Promise<ProfileState> {
  const user = await requireCurrentUser();
  const result = emailSchema.safeParse(formData.get("email"));
  if (!result.success) {
    return { error: result.error.issues[0].message };
  }

  const email = result.data.toLowerCase();
  if (email === user.email) {
    return { success: "Adresse e-mail enregistrée." };
  }

  try {
    if (!(await saveEmail(user.id, email))) {
      return { error: "Cette adresse e-mail n’a pas pu être enregistrée." };
    }
  } catch {
    return { error: "La modification de l’adresse e-mail est momentanément indisponible." };
  }

  revalidatePath("/profile");
  return { success: "Adresse e-mail enregistrée." };
}

/** Applique la règle ORION avant de demander le changement du mot de passe. */
export async function changePassword(
  _previousState: ProfileState,
  formData: FormData,
): Promise<ProfileState> {
  await requireCurrentUser();
  const result = changePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
  });
  if (!result.success) {
    return { error: result.error.issues[0].message };
  }

  try {
    await savePassword(result.data.currentPassword, result.data.newPassword);
  } catch (error) {
    if (isAPIError(error) && error.body?.code === "INVALID_PASSWORD") {
      return { error: "Le mot de passe actuel est incorrect." };
    }
    return { error: "La modification du mot de passe est momentanément indisponible." };
  }

  return { success: "Mot de passe modifié." };
}
