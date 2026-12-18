import { ArrowDown, ArrowUp } from "lucide-react";
import Link from "next/link";
import { MddLogo } from "@/components/mdd-logo";
import { getCurrentUser } from "@/features/auth/auth.service";
import { PostDate } from "@/features/posts/post-date";
import { getFeed } from "@/features/posts/post.service";

export default async function Home({ searchParams }: PageProps<"/">) {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <main className="grid min-h-dvh place-items-center px-5 py-10">
        <div className="flex flex-col items-center gap-8 sm:gap-12">
          <h1 className="sr-only">Monde de Dév</h1>
          <MddLogo className="w-44 sm:w-72" />
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-7">
            <Link href="/login" className="mdd-button min-w-40 border border-foreground/60 bg-background text-foreground hover:bg-accent">Se connecter</Link>
            <Link href="/register" className="mdd-button min-w-40 border border-foreground/60 bg-background text-foreground hover:bg-accent">S’inscrire</Link>
          </div>
        </div>
      </main>
    );
  }

  const order = (await searchParams).sort === "asc" ? "asc" : "desc";
  const posts = await getFeed(user.id, order);
  const sortLabel = order === "desc" ? "du plus récent au plus ancien" : "du plus ancien au plus récent";
  const nextSortLabel = order === "desc" ? "du plus ancien au plus récent" : "du plus récent au plus ancien";

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-7 md:py-7">
      <h1 className="sr-only">Fil d’actualité</h1>
      <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
        <Link href="/articles/new" className="mdd-button min-w-40">Créer un article</Link>
        <Link
          href={order === "desc" ? "/?sort=asc" : "/"}
          aria-label={`Trier ${nextSortLabel}. Tri actuel : ${sortLabel}.`}
          className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-semibold hover:bg-accent"
        >
          Trier par {order === "desc" ? <ArrowDown size={16} aria-hidden="true" /> : <ArrowUp size={16} aria-hidden="true" />}
        </Link>
      </div>
      {posts.length === 0 && (
        <p className="mdd-card text-center">
          Aucun article dans ton fil. Tu peux suivre des <Link href="/topics" className="text-primary underline">thèmes</Link> pour retrouver leurs articles ici.
        </p>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {posts.map((post) => (
          <li key={post.id} className="min-w-0">
            <Link href={`/articles/${post.id}`} className="mdd-card block h-full space-y-2 hover:bg-accent">
              <h2 className="font-semibold [overflow-wrap:anywhere]">{post.title}</h2>
              <p className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
                <PostDate date={post.createdAt} />
                <span className="[overflow-wrap:anywhere]">{post.author.displayUsername ?? post.author.name}</span>
              </p>
              <p className="line-clamp-4 text-sm [overflow-wrap:anywhere]">{post.content}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
