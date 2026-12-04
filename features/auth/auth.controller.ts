"use server";

import { isAPIError } from "better-auth/api";
import { z } from "zod";
import { registerAccount } from "./auth.service";

const registerSchema = z.object({
  username: z
    .string("Renseigne ton pseudo.")
    .trim()
    .min(3, "Le pseudo doit contenir au moins 3 caractères.")
    .max(30, "Le pseudo doit contenir au plus 30 caractères.")
    .regex(
      /^[a-z0-9_.]+$/i,
      "Utilise des lettres, des chiffres, des points ou des tirets bas.",
    ),
  email: z
    .string("Renseigne ton adresse e-mail.")
    .trim()
    .pipe(z.email("Renseigne une adresse e-mail valide.")),
  password: z
    .string("Renseigne ton mot de passe.")
    .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
    .max(128, "Le mot de passe doit contenir au plus 128 caractères.")
    .refine(
      (password) =>
        /\p{Lu}/u.test(password) &&
        /\p{Ll}/u.test(password) &&
        /\p{Nd}/u.test(password) &&
        /[\p{P}\p{S}]/u.test(password),
      "Ajoute une majuscule, une minuscule, un chiffre et un caractère spécial.",
    ),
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
