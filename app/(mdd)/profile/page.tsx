import { requireCurrentUser } from "@/features/auth/auth.service";
import { ProfileForms } from "@/features/profile/profile-forms";
import { SubscriptionForm } from "@/features/subscriptions/subscription-form";
import { getSubscribedTopics } from "@/features/subscriptions/subscription.service";

export default async function ProfilePage() {
  const user = await requireCurrentUser();
  const topics = await getSubscribedTopics(user.id);

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-5 sm:px-7 md:py-7">
      <h1 className="text-center text-2xl font-semibold">Profil utilisateur</h1>
      <div className="mx-auto max-w-sm">
        <ProfileForms username={user.username} email={user.email} />
      </div>
      <section aria-labelledby="subscriptions-heading" className="space-y-4 border-t pt-5">
        <h2 id="subscriptions-heading" className="text-center text-xl font-semibold">
          Abonnements
        </h2>
        {topics.length === 0 && <p>Tu ne suis encore aucun thème.</p>}
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {topics.map((topic) => (
            <li key={topic.id} className="mdd-card flex flex-col gap-2">
              <h3 className="font-semibold">{topic.title}</h3>
              <p className="flex-1 text-sm">{topic.description}</p>
              <SubscriptionForm topicId={topic.id} mode="unsubscribe" />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
