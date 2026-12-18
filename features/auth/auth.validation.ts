import { z } from "zod";

export const usernameSchema = z
  .string("Renseigne ton pseudo.")
  .trim()
  .min(3, "Le pseudo doit contenir au moins 3 caractères.")
  .max(30, "Le pseudo doit contenir au plus 30 caractères.")
  .regex(
    /^[a-z0-9_.]+$/i,
    "Utilise des lettres, des chiffres, des points ou des tirets bas.",
  );

export const emailSchema = z
  .string("Renseigne ton adresse e-mail.")
  .trim()
  .pipe(z.email("Renseigne une adresse e-mail valide."));

export const passwordSchema = z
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
  );
