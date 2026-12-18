"use client";

import { useActionState } from "react";
import {
  changePassword,
  updateEmail,
  updateUsername,
  type ProfileState,
} from "./profile.controller";

const initialState: ProfileState = {};

function Feedback({ state }: { state: ProfileState }) {
  return (
    <>
      {state.error && <p role="alert" className="text-sm text-destructive">{state.error}</p>}
      {state.success && <p role="status" className="text-sm">{state.success}</p>}
    </>
  );
}

type FieldProps = {
  name: "username" | "email";
  label: string;
  buttonLabel: string;
  value: string;
  action: (state: ProfileState, formData: FormData) => Promise<ProfileState>;
};

function ProfileFieldForm({ name, label, buttonLabel, value, action }: FieldProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-2">
      <label htmlFor={name} className="block font-medium">{label}</label>
      <input
        id={name}
        name={name}
        type={name === "email" ? "email" : "text"}
        autoComplete={name}
        defaultValue={value}
        required
        className="mdd-field"
      />
      <button type="submit" disabled={isPending} className="mdd-button">{buttonLabel}</button>
      <Feedback state={state} />
    </form>
  );
}

export function ProfileForms({ username, email }: { username: string; email: string }) {
  const [state, formAction, isPending] = useActionState(changePassword, initialState);

  return (
    <div className="space-y-6">
      <ProfileFieldForm
        name="username"
        label="Pseudo"
        value={username}
        buttonLabel="Enregistrer le pseudo"
        action={updateUsername}
      />
      <ProfileFieldForm
        name="email"
        label="Adresse e-mail"
        value={email}
        buttonLabel="Enregistrer l’e-mail"
        action={updateEmail}
      />
      <form action={formAction} className="space-y-3">
        <div className="space-y-1">
          <label htmlFor="currentPassword" className="block font-medium">
            Mot de passe actuel
          </label>
          <input
            id="currentPassword"
            name="currentPassword"
            type="password"
            autoComplete="current-password"
            required
            className="mdd-field"
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="newPassword" className="block font-medium">
            Nouveau mot de passe
          </label>
          <input
            id="newPassword"
            name="newPassword"
            type="password"
            autoComplete="new-password"
            required
            className="mdd-field"
          />
        </div>
        <button type="submit" disabled={isPending} className="mdd-button">
          Changer le mot de passe
        </button>
        <Feedback state={state} />
      </form>
    </div>
  );
}
