"use client";

import { Send } from "lucide-react";
import { useActionState } from "react";
import { publishComment } from "./post.controller";

export function CommentForm({ postId }: { postId: string }) {
  const [state, formAction, isPending] = useActionState(publishComment.bind(null, postId), {});

  return (
    <form action={formAction} className="space-y-2">
      <label htmlFor="comment-content" className="block text-sm font-medium">Ton commentaire</label>
      <div className="flex items-start gap-2 sm:gap-4">
        <textarea
          id="comment-content"
          name="content"
          defaultValue={state.content}
          required
          rows={3}
          placeholder="Écris ici ton commentaire"
          className="mdd-field min-w-0 flex-1 resize-y"
        />
        <button
          type="submit"
          disabled={isPending}
          aria-label="Envoyer le commentaire"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-primary hover:bg-accent disabled:opacity-65"
        >
          <Send size={25} aria-hidden="true" />
        </button>
      </div>
      {state.error && <p role="alert" className="text-sm text-destructive">{state.error}</p>}
    </form>
  );
}
