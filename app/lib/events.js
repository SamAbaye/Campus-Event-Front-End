import { cacheLife } from "next/cache";

async function getEvents() {
    "use cache";
    cacheLife("hours");

    const response = await fetch("http://localhost:4000/api/events");
    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    const data = await response.json();
    return (data.items ?? []).map((event) => ({
        ...event,
        summary: event.description,
    }));
}

export async function allEvents() {
    return getEvents();
}

    export async function getEvent(id) {
    const events = await allEvents();
    return events.find((event) => event.id === Number(id)) ?? null;
}