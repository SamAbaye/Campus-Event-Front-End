import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import eventImage from "@/public/assets/image.png";
import { allEvents, getEvent } from "../../lib/events";

export async function generateStaticParams() {

    const events = await allEvents();

    if (!events || events.length === 0) {
        return [{ id: "__placeholder__" }];
    }
    
    return events.map((event) => ({
        id: String(event.id),
    }));
}
export default async function EventPage({ params }) {
    const { id } = await params;
    if (id === "__placeholder__") {
        notFound();
    }

    const event = await getEvent(id);
    if (!event) {
        notFound();
    }
    return (
      <main className="mx-auto max-w-3xl px-4 py-8" key={event.id}>
        <Link
          href="/events"
          className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-stone-600 transition hover:text-amber-600"
        >
          ← Back to Events
        </Link>
        <article className="overflow-hidden rounded-2xl bg-white shadow-lg">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src={eventImage}
              alt={`${event.title}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-4 p-6 md:p-8">
            <span className="text-xs font-medium uppercase tracking-wide text-stone-500">
              {event.category}
            </span>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-stone-900">
                {event.title}
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              {event.isPublished && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
                  ⭐ {event.status}
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-amber-600">
              {event.location}{" "}
            </p>
            <p className="text-lg italic text-stone-600">{event.category}</p>
            <p className="leading-relaxed text-stone-700">{event.summary}</p>
            {event.sessions?.length > 0 && (
              <div>
                <h3 className="mb-2 font-semibold text-stone-900">
                  Ingredients
                </h3>
                <ul className="grid list-inside list-disc gap-1 text-stone-700 sm:grid-cols-2">
                  {event.sessions &&
                    event.sessions.map((e) => (
                      <li key={e.id}>{e.title}</li>
                    ))}
                </ul>
              </div>
            )}
          </div>
        </article>
      </main>
    );
}