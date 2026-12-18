import { requireCurrentUser } from "@/features/auth/auth.service";
import { SubscriptionForm } from "@/features/subscriptions/subscription-form";
import { getTopics } from "@/features/subscriptions/subscription.service";

export default async function TopicsPage() {
  const user = await requireCurrentUser();
  const topics = await getTopics(user.id);

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-7 md:py-7">
      <h1 className="sr-only">Thèmes</h1>
      {topics.length === 0 && <p>Aucun thème disponible.</p>}
      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {topics.map((topic) => (
          <li key={topic.id} className="mdd-card flex flex-col gap-2">
            <h2 className="text-lg font-semibold">{topic.title}</h2>
            <p className="flex-1 text-sm">{topic.description}</p>
            <SubscriptionForm
              topicId={topic.id}
              mode="subscribe"
              alreadySubscribed={topic.isSubscribed}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}
