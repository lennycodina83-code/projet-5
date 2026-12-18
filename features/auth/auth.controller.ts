"use server";

import { isAPIError } from "better-auth/api";
import { redirect } from "next/navigation";
import { z } from "zod";
import { registerAccount, signInAccount, signOutAccount } from "./auth.service";
import { emailSchema, passwordSchema, usernameSchema } from "./auth.validation";

const registerSchema = z.object({
  username: usernameSchema,
  email: emailSchema,
  password: passwordSchema,
});

export type RegistrationState = {
  status: "idle" | "error" | "success";
  errors?: Partial<Record<keyof z.infer<typeof registerSchema>, string[]>>;
  message?: string;
};

/** Valide le formulaire côté serveur et renvoie son état à l’interface. */
export async function register(
  _previousState: RegistrationState,
  formData: FormData,
): Promise<RegistrationState> {
  const result = registerSchema.safeParse({
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!result.success) {
    return { status: "error", errors: z.flattenError(result.error).fieldErrors };
  }

  try {
    await registerAccount(result.data);
  } catch (error) {
    if (isAPIError(error) && error.body?.code === "USERNAME_IS_ALREADY_TAKEN") {
      return {
        status: "error",
        errors: { username: ["Ce pseudo est déjà utilisé."] },
      };
    }

    return {
      status: "error",
      message: "L’inscription n’a pas abouti. Réessaie dans un instant.",
    };
  }

  return { status: "success", message: "Demande d’inscription prise en compte." };
}

const loginSchema = z.object({
  identifier: z.string().trim().min(1),
  password: z.string().min(1).max(128),
});

export type LoginState = { message?: string };

/** Vérifie le formulaire et ouvre la session avant le retour à l’accueil. */
export async function login(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const result = loginSchema.safeParse({
    identifier: formData.get("identifier"),
    password: formData.get("password"),
  });
  if (!result.success) {
    return { message: "Renseigne ton e-mail ou ton pseudo et ton mot de passe." };
  }

  try {
    await signInAccount(result.data.identifier, result.data.password);
  } catch (error) {
    const code = isAPIError(error) ? error.body?.code : undefined;
    if (
      code === "INVALID_EMAIL_OR_PASSWORD" ||
      code === "INVALID_USERNAME_OR_PASSWORD"
    ) {
      return { message: "Identifiant ou mot de passe incorrect." };
    }

    return { message: "La connexion est momentanément indisponible. Réessaie." };
  }

  redirect("/");
}

/** Ferme la session et redirige vers l’accueil public. */
export async function logout() {
  await signOutAccount();
  redirect("/");
}
