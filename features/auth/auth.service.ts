import "server-only";

import { prismaAdapter } from "@better-auth/prisma-adapter";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { username } from "better-auth/plugins";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

const { AUTH_SECRET, AUTH_URL } = process.env;
if (!AUTH_SECRET || !AUTH_URL) {
  throw new Error("AUTH_SECRET et AUTH_URL doivent être renseignées.");
}

export const auth = betterAuth({
  secret: AUTH_SECRET,
  baseURL: AUTH_URL,
  database: prismaAdapter(prisma, { provider: "postgresql", transaction: true }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
  },
  user: {
    changeEmail: { enabled: true, updateEmailWithoutVerification: true },
  },
  plugins: [username(), nextCookies()],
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

/** Ouvre une session persistante à partir d’un e-mail ou d’un pseudo. */
export async function signInAccount(identifier: string, password: string) {
  const requestHeaders = await headers();

  if (identifier.includes("@")) {
    await auth.api.signInEmail({
      headers: requestHeaders,
      body: { email: identifier, password, rememberMe: true },
    });
    return;
  }

  await auth.api.signInUsername({
    headers: requestHeaders,
    body: { username: identifier, password, rememberMe: true },
  });
}

/** Lit les données du compte courant à partir de la session de la requête. */
export async function getCurrentUser() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return null;
  }

  const { user } = session;
  return {
    id: user.id,
    username: user.displayUsername ?? user.username ?? user.name,
    email: user.email,
  };
}

/** Redirige vers la connexion quand la requête n’a pas de session valide. */
export async function requireCurrentUser() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

/** Révoque la session courante et efface son cookie. */
export async function signOutAccount() {
  await auth.api.signOut({ headers: await headers() });
}
