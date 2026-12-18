import { describe, expect, it } from "vitest";
import { emailSchema, passwordSchema, usernameSchema } from "./auth.validation";

describe("Mot de passe", () => {
  it("accepte un mot de passe valide de huit caractères", () => {
    const password = "Dev123!x";
    const result = passwordSchema.safeParse(password);

    expect(result.success).toBe(true);
  });

  it.each([
    ["un mot de passe de sept caractères", "Dev12!x"],
    ["un mot de passe sans majuscule", "dev123!x"],
    ["un mot de passe sans minuscule", "DEV123!X"],
    ["un mot de passe sans chiffre", "Devabc!x"],
    ["un mot de passe sans caractère spécial", "Dev1234x"],
    ["un mot de passe de cent vingt-neuf caractères", "Ab1!" + "x".repeat(125)],
    ["un champ absent", null],
  ])("refuse %s", (_cas, password) => {
    expect(passwordSchema.safeParse(password).success).toBe(false);
  });

  it("garde les espaces saisis dans un mot de passe valide", () => {
    const password = " Dev123!x ";

    expect(passwordSchema.parse(password)).toBe(password);
  });
});

describe("Pseudo", () => {
  it("retire les espaces autour d’un pseudo valide", () => {
    expect(usernameSchema.parse("  Dev.User_22  ")).toBe("Dev.User_22");
  });

  it.each([
    ["trop court", "ab"],
    ["trop long", "a".repeat(31)],
    ["avec un caractère interdit", "dev@example"],
    ["vide", "   "],
    ["absent", null],
  ])("refuse un pseudo %s", (_cas, username) => {
    expect(usernameSchema.safeParse(username).success).toBe(false);
  });
});

describe("Adresse e-mail", () => {
  it("retire les espaces autour d’une adresse valide", () => {
    expect(emailSchema.parse("  dev@example.test  ")).toBe("dev@example.test");
  });

  it.each([
    ["mal formée", "dev.example.test"],
    ["vide", "   "],
    ["absente", null],
  ])("refuse une adresse %s", (_cas, email) => {
    expect(emailSchema.safeParse(email).success).toBe(false);
  });
});
