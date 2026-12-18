"use client";

import { useActionState } from "react";
import { subscribe, unsubscribe, type SubscriptionState } from "./subscription.controller";

type Props = {
  topicId: string;
  mode: "subscribe" | "unsubscribe";
  alreadySubscribed?: boolean;
};

const initialState: SubscriptionState = {};

export function SubscriptionForm({ topicId, mode, alreadySubscribed = false }: Props) {
  const action = mode === "subscribe" ? subscribe : unsubscribe;
  const [state, formAction, isPending] = useActionState(action, initialState);
  const label = mode === "subscribe" ? "S’abonner" : "Se désabonner";

  return (
    <form action={formAction} className="space-y-2 text-center">
      <input type="hidden" name="topicId" value={topicId} />
      <button
        type="submit"
        disabled={isPending || alreadySubscribed}
        className="mdd-button min-w-36 disabled:bg-neutral-300 disabled:text-neutral-700 disabled:opacity-100"
      >
        {alreadySubscribed ? "Déjà abonné" : label}
      </button>
      {state.error && <p role="alert" className="text-sm text-destructive">{state.error}</p>}
    </form>
  );
}
