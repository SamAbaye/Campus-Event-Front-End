import EventCard from "./EventCard";
export default function EventList({ events }) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {events.map((e) => (
          <EventCard key={e.id} {...e} />
        ))}
      </div>
    </div>
  );
}
