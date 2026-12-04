"use client";

import { useActionState, useState } from "react";
import { register, type RegistrationState } from "./auth.controller";

const initialState: RegistrationState = { status: "idle" };
const inputClass = "w-full rounded-md border border-input px-3 py-2";
const errorClass = "text-sm text-destructive";

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(register, initialState);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const { errors, message } = state;

  if (state.status === "success") {
    return <p role="status">{message}</p>;
  }

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-1">
        <label htmlFor="username" className="block font-medium">
          Pseudo
        </label>
        <input
          id="username"
          name="username"
          autoComplete="username"
          required
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          aria-invalid={Boolean(errors?.username)}
          aria-describedby={errors?.username ? "username-error" : undefined}
          className={inputClass}
        />
        {errors?.username && (
          <p id="username-error" role="alert" className={errorClass}>
            {errors.username[0]}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="email" className="block font-medium">
          Adresse e-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={Boolean(errors?.email)}
          aria-describedby={errors?.email ? "email-error" : undefined}
          className={inputClass}
        />
        {errors?.email && (
          <p id="email-error" role="alert" className={errorClass}>
            {errors.email[0]}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="password" className="block font-medium">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          aria-invalid={Boolean(errors?.password)}
          aria-describedby={errors?.password ? "password-hint password-error" : "password-hint"}
          className={inputClass}
        />
        <p id="password-hint" className="text-sm text-muted-foreground">
          8 caractères minimum, avec une majuscule, une minuscule, un chiffre et un caractère spécial.
        </p>
        {errors?.password && (
          <p id="password-error" role="alert" className={errorClass}>
            {errors.password[0]}
          </p>
        )}
      </div>

      {message && <p role="alert" className={errorClass}>{message}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
      >
        {isPending ? "Inscription en cours…" : "S’inscrire"}
      </button>
    </form>
  );
}
