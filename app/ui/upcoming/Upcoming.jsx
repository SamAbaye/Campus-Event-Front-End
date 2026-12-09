import EventCard from  '../../events/event/EventCard';


async function getEventData() {
    const data = await fetch("http://localhost:4000/api/events", {
        
        cache: 'no-store', 
    });
    if (!data.ok) {
        console.error("Fetch failed with status:", data.status);
        throw new Error("Failed to fetch events");
    }
    return data.json()
    }
    async function UpcomingEvents() {
    const data = await getEventData();
    const events = (data.items ?? []).filter((event) => event.status === 'Upcoming');
    

    const loading = false;
    const error = null;

    let content;
    if (loading) {
        content = <p>Loading the events…</p>;
    } else if (error) {
        content = <p className="err">{error}</p>;
    } else if (events.length === 0) {
        content = <p>No events yet.</p>;
    } else {
        content = events.map((e) => <EventCard key={e.id} {...e} />);
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {content}
        </div>
    );
}

export default UpcomingEvents;
