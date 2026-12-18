"use client";

import { useActionState, useState } from "react";
import { login, type LoginState } from "./auth.controller";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, initialState);
  const [identifier, setIdentifier] = useState("");

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-1">
        <label htmlFor="identifier" className="block font-medium">
          Adresse e-mail ou pseudo
        </label>
        <input
          id="identifier"
          name="identifier"
          autoComplete="username"
          required
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
          className="mdd-field"
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="password" className="block font-medium">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mdd-field"
        />
      </div>
      {state.message && (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={isPending}
        className="mdd-button mx-auto flex w-fit min-w-32"
      >
        {isPending ? "Connexion en cours…" : "Se connecter"}
      </button>
    </form>
  );
}
