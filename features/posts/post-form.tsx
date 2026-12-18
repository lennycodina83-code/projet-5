"use client";

import { useActionState } from "react";
import { publishPost } from "./post.controller";

export function PostForm({ topics }: { topics: { id: string; title: string }[] }) {
  const [state, formAction, isPending] = useActionState(publishPost, {});
  const topicId = state.values?.topicId ?? "";

  if (topics.length === 0) {
    return <p>Aucun thème disponible pour publier un article.</p>;
  }

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-1">
        <label htmlFor="topic" className="block text-sm font-medium">Thème</label>
        {/* La clé réinitialise le choix par défaut au thème renvoyé après une erreur. */}
        <select
          key={topicId}
          id="topic"
          name="topicId"
          required
          defaultValue={topicId}
          className="mdd-field"
        >
          <option value="" disabled>
            Sélectionner un thème
          </option>
          {topics.map(({ id, title }) => (
            <option key={id} value={id}>{title}</option>
          ))}
        </select>
      </div>
      <div className="space-y-1">
        <label htmlFor="title" className="block text-sm font-medium">Titre de l’article</label>
        <input
          id="title"
          name="title"
          required
          defaultValue={state.values?.title}
          className="mdd-field"
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="post-content" className="block text-sm font-medium">Contenu de l’article</label>
        <textarea
          id="post-content"
          name="content"
          required
          rows={7}
          defaultValue={state.values?.content}
          className="mdd-field resize-y"
        />
      </div>
      {state.error && <p role="alert" className="text-sm text-destructive">{state.error}</p>}
      <div className="text-center">
        <button type="submit" disabled={isPending} className="mdd-button min-w-32">
          {isPending ? "Publication…" : "Créer"}
        </button>
      </div>
    </form>
  );
}
