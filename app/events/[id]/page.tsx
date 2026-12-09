import { EventDetail } from "../../ui/EventsExperience";

export default async function EventRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EventDetail id={id} />;
}
