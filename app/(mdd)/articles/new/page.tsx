import { BackLink } from "@/components/back-link";
import { requireCurrentUser } from "@/features/auth/auth.service";
import { PostForm } from "@/features/posts/post-form";
import { getPostTopics } from "@/features/posts/post.service";

export default async function NewPostPage() {
  await requireCurrentUser();
  const topics = await getPostTopics();

  return (
    <main className="mx-auto max-w-6xl px-4 py-4 sm:px-7 md:py-7">
      <BackLink href="/" label="Retour aux articles" />
      <div className="mx-auto max-w-md space-y-6">
        <h1 className="text-center text-2xl font-semibold">Créer un nouvel article</h1>
        <PostForm topics={topics} />
      </div>
    </main>
  );
}
