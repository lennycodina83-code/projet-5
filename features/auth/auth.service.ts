import "server-only";

import { prismaAdapter } from "@better-auth/prisma-adapter";
import { betterAuth } from "better-auth";
import { username } from "better-auth/plugins";
import { prisma } from "@/lib/prisma";

const { AUTH_SECRET, AUTH_URL } = process.env;
if (!AUTH_SECRET || !AUTH_URL) {
  throw new Error("AUTH_SECRET et AUTH_URL doivent être renseignées.");
}

const auth = betterAuth({
  secret: AUTH_SECRET,
  baseURL: AUTH_URL,
  database: prismaAdapter(prisma, { provider: "postgresql", transaction: true }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
  },
  plugins: [username()],
});

type Registration = {
  username: string;
  email: string;
  password: string;
};

/** Crée un compte avec le fournisseur d’identification par mot de passe. */
export async function registerAccount(registration: Registration) {
  await auth.api.signUpEmail({
    body: { ...registration, name: registration.username },
  });
}
