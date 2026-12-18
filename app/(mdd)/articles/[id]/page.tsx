import { notFound } from "next/navigation";
import { BackLink } from "@/components/back-link";
import { requireCurrentUser } from "@/features/auth/auth.service";
import { CommentForm } from "@/features/posts/comment-form";
import { PostDate } from "@/features/posts/post-date";
import { getPost } from "@/features/posts/post.service";

export default async function PostPage({ params }: PageProps<"/articles/[id]">) {
  await requireCurrentUser();
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-5 sm:px-7 md:py-8">
      <article className="space-y-4">
        <div className="flex items-start gap-2 sm:gap-4">
          <BackLink href="/" label="Retour aux articles" />
          <h1 className="min-w-0 pt-1.5 text-2xl font-semibold [overflow-wrap:anywhere]">{post.title}</h1>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
          <PostDate date={post.createdAt} />
          <span className="[overflow-wrap:anywhere]">{post.author.displayUsername ?? post.author.name}</span>
          <span>{post.topic.title}</span>
        </div>
        <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{post.content}</p>
      </article>
      <section aria-labelledby="comments-heading" className="space-y-4 border-t pt-5">
        <h2 id="comments-heading" className="text-lg font-semibold">Commentaires</h2>
        {post.comments.length === 0 && <p className="text-sm text-muted-foreground">Aucun commentaire pour le moment.</p>}
        <ul className="space-y-3">
          {post.comments.map((comment) => (
            <li key={comment.id} className="grid gap-1 md:grid-cols-[minmax(0,9rem)_1fr] md:gap-4">
              <span className="text-sm font-medium [overflow-wrap:anywhere]">
                {comment.author.displayUsername ?? comment.author.name}
              </span>
              <p className="mdd-card whitespace-pre-wrap text-sm [overflow-wrap:anywhere]">{comment.content}</p>
            </li>
          ))}
        </ul>
        <CommentForm postId={post.id} />
      </section>
    </main>
  );
}
