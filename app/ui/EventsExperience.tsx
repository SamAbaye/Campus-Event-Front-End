"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { api, CampusEvent, EventPage } from "../lib/api";

const categories = ["All", "technology", "careers", "arts", "business", "community"];
const dateLabel = (value: string, options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }) => new Intl.DateTimeFormat("en", options).format(new Date(value));
const timeLabel = (value: string) => new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" }).format(new Date(value));

function EventCard({ event, index = 0 }: { event: CampusEvent; index?: number }) {
  return <Link href={`/events/${event.id}`} className={`event-card tone-${index % 4}`}><div className="card-art"><span className="card-date"><b>{dateLabel(event.eventDate, { month: "short" }).toUpperCase()}</b>{dateLabel(event.eventDate, { day: "numeric" })}</span><span className="card-spark">{["✳", "✦", "✹", "✷"][index % 4]}</span><span className="card-category">{event.category}</span></div><div className="card-body"><div className="card-meta"><span>{event.status}</span><span>↗</span></div><h3>{event.title}</h3><p>{event.description}</p><div className="card-footer"><span>⌖ &nbsp;{event.location}</span><span>{event.sessions?.length ?? 0} sessions</span></div></div></Link>;
}

export function EventsPage() {
  const [data, setData] = useState<EventPage | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("soonest");
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");

  async function load() {
    setLoading(true); setError("");
    try {
      const q = new URLSearchParams({ page: String(page), limit: "9", sortBy: sort === "title" ? "title" : "eventDate", order: sort === "latest" ? "desc" : "asc" });
      if (category !== "All") q.set("category", category);
      setData(await api<EventPage>(`/events?${q}`));
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Couldn’t load events."); }
    finally { setLoading(false); }
  }
  useEffect(() => {
    void load();
    const reload = () => { void load(); };
    window.addEventListener("campus:auth-changed", reload);
    return () => window.removeEventListener("campus:auth-changed", reload);
  }, [page, category, sort]);
  useEffect(() => { setQuery(new URLSearchParams(window.location.search).get("q") || ""); }, []);
  const filtered = useMemo(() => (data?.items ?? []).filter(e => !query || `${e.title} ${e.description} ${e.location} ${e.category}`.toLowerCase().includes(query.toLowerCase())), [data, query]);

  return <main className="content-shell"><div className="section-heading"><div><span className="eyebrow">FIND YOUR PEOPLE</span><h1>What’s happening<span className="heading-period">.</span></h1><p>Good ideas, good company, good reasons to get out there.</p></div><span className="heading-count">{data?.total ?? "—"}<small> EVENTS TO EXPLORE</small></span></div>
    <section className="browse-panel"><div className="browse-top"><div className="category-tabs" aria-label="Filter by category">{categories.map(c => <button key={c} className={category === c ? "selected" : ""} onClick={() => { setCategory(c); setPage(1); }}>{c === "All" ? "All events" : c[0].toUpperCase() + c.slice(1)}</button>)}</div><label className="sort-control">SORT BY <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}><option value="soonest">Soonest</option><option value="latest">Latest</option><option value="title">A–Z</option></select></label></div>
    {query && <div className="query-notice">Showing matches for <b>“{query}”</b><button onClick={() => { setQuery(""); window.history.replaceState({}, "", "/events"); }}>Clear ×</button></div>}
    {loading ? <div className="state-panel"><span className="loader" />Finding the good stuff…</div> : error ? <div className="state-panel error-panel"><span>⚠</span><h2>{error.includes("sign in") ? "Sign in to explore campus events." : "We couldn’t load the events."}</h2><p>{error.includes("sign in") ? "The events service needs a student, organizer, or admin account." : error}</p>{error.includes("sign in") ? <button className="button button-dark" onClick={() => window.dispatchEvent(new Event("campus:open-login"))}>Sign in or create an account <span>↗</span></button> : <button className="button button-dark" onClick={() => void load()}>Try again ↗</button>}</div> : filtered.length ? <div className="event-grid">{filtered.map((event, i) => <EventCard key={event.id} event={event} index={i} />)}</div> : <div className="state-panel"><span>✳</span><h2>No events found just yet.</h2><p>Try another category or clear your search. Something good is always around the corner.</p><button className="button button-light" onClick={() => { setCategory("All"); setQuery(""); window.history.replaceState({}, "", "/events"); }}>See all events</button></div>}
    {!loading && !error && (data?.totalPages ?? 0) > 1 && <div className="pagination"><button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>← Previous</button><span>Page {data?.page} of {data?.totalPages}</span><button disabled={page >= (data?.totalPages ?? 1)} onClick={() => setPage(p => p + 1)}>Next →</button></div>}
    </section><div className="host-banner"><span className="host-icon">✳</span><div><b>Have something worth sharing?</b><p>Bring your idea to life and invite campus along.</p></div><Link href="/create" className="text-link">Host an event <span>↗</span></Link></div>
  </main>;
}

export function EventDetail({ id }: { id: string }) {
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [sessions, setSessions] = useState<CampusEvent["sessions"]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [authVersion, setAuthVersion] = useState(0);
  useEffect(() => { const reload = () => setAuthVersion(v => v + 1); window.addEventListener("campus:auth-changed", reload); return () => window.removeEventListener("campus:auth-changed", reload); }, []);
  useEffect(() => { let active = true; setLoading(true); setError(""); (async () => { try { const item = await api<CampusEvent>(`/events/${id}`); if (!active) return; setEvent(item); const result = await api<CampusEvent["sessions"]>(`/events/${id}/sessions`); if (active) setSessions(result ?? item.sessions ?? []); } catch (cause) { if (active) setError(cause instanceof Error ? cause.message : "Couldn’t load this event."); } finally { if (active) setLoading(false); } })(); return () => { active = false; }; }, [id, authVersion]);
  if (loading) return <main className="content-shell"><div className="state-panel"><span className="loader" />Getting the details…</div></main>;
  if (error || !event) return <main className="content-shell"><div className="state-panel error-panel"><span>✳</span><h2>{error.includes("sign in") ? "Sign in to view this event." : "We can’t find that event."}</h2><p>{error}</p>{error.includes("sign in") ? <button className="button button-dark" onClick={() => window.dispatchEvent(new Event("campus:open-login"))}>Sign in or create an account <span>↗</span></button> : <Link href="/events" className="button button-dark">Back to events ↗</Link>}</div></main>;
  return <main className="content-shell detail-shell"><Link href="/events" className="back-link">← &nbsp;ALL EVENTS</Link><article className="detail-hero"><div className="detail-art"><span className="eyebrow">{event.category} &nbsp; · &nbsp; {event.status}</span><span className="detail-glyph">✳</span><span className="detail-art-note">SHOW UP<br />AS YOU ARE.</span></div><div className="detail-copy"><span className="eyebrow">CAMPUS EVENT NO. {String(event.id).padStart(2, "0")}</span><h1>{event.title}<span className="heading-period">.</span></h1><p className="detail-description">{event.description}</p><div className="detail-facts"><div><span>WHEN</span><b>{dateLabel(event.eventDate, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</b></div><div><span>WHERE</span><b>{event.location}</b></div><div><span>TYPE</span><b>{event.category}</b></div></div></div></article><section className="sessions-section"><div className="sessions-heading"><div><span className="eyebrow">THE RUN OF SHOW</span><h2>On the <em>schedule.</em></h2></div><span className="heading-count">{sessions?.length ?? 0}<small> SESSIONS</small></span></div>{sessions?.length ? <div className="session-list">{sessions.map((s, i) => <article className="session-row" key={s.id}><span className="session-number">{String(i + 1).padStart(2, "0")}</span><div className="session-main"><h3>{s.title}</h3><p>{s.room} · {s.mode}</p></div><div className="session-time"><b>{timeLabel(s.startAt)}</b><span>to {timeLabel(s.endAt)}</span></div></article>)}</div> : <div className="empty-sessions">No sessions have been added yet. Check back soon.</div>}</section><div className="detail-back"><Link href="/events" className="button button-dark">Keep exploring <span>↗</span></Link></div></main>;
}

export function CreateEvent() {
  const [form, setForm] = useState({ title: "", description: "", category: "Community", location: "", eventDate: "" });
  const [message, setMessage] = useState(""); const [success, setSuccess] = useState(false); const [busy, setBusy] = useState(false);
  const [minimumDate, setMinimumDate] = useState("");
  useEffect(() => { setMinimumDate(new Date().toISOString().slice(0, 16)); }, []);
  async function submit(e: FormEvent) { e.preventDefault(); setBusy(true); setMessage(""); setSuccess(false); try { const created = await api<CampusEvent>("/events", { method: "POST", body: JSON.stringify({ ...form, eventDate: new Date(form.eventDate).toISOString(), isPublished: true }) }); setSuccess(true); setMessage("Your event is live. Let’s get people together."); setForm({ title: "", description: "", category: "Community", location: "", eventDate: "" }); window.location.assign(`/events/${created.id}`); } catch (cause) { setMessage(cause instanceof Error ? cause.message : "Couldn’t create your event."); } finally { setBusy(false); } }
  return <main className="content-shell create-shell"><div className="section-heading"><div><span className="eyebrow">MAKE IT HAPPEN</span><h1>Bring people <em>together.</em></h1><p>A great event starts with an idea. Tell us about yours.</p></div><span className="create-star">✳</span></div><div className="create-layout"><form className="event-form" onSubmit={submit}><div className="form-intro"><span>01 / THE DETAILS</span><p>Give your event the introduction it deserves.</p></div><label>Event name<input required maxLength={120} placeholder="e.g. The big idea jam" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></label><label>What’s it about?<textarea required rows={4} maxLength={2000} placeholder="A few words to help people picture it…" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></label><div className="form-row"><label>Category<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{categories.slice(1).map(c => <option key={c} value={c}>{c[0].toUpperCase() + c.slice(1)}</option>)}</select></label><label>Campus spot<input required maxLength={160} placeholder="Building, room, or online" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} /></label></div><label>Date and time<input required type="datetime-local" min={minimumDate} value={form.eventDate} onChange={e => setForm({ ...form, eventDate: e.target.value })} /></label>{message && <p className={success ? "form-success" : "form-error"}>{message}</p>}<button disabled={busy} className="button button-dark form-submit">{busy ? "Putting it together…" : "Publish your event"}<span>↗</span></button><p className="fine-print">Event publishing is available to signed-in organizers and admins. <Link href="/">Sign in from the top of the page.</Link></p></form><aside className="create-aside"><span className="aside-spark">✳</span><span className="eyebrow">A LITTLE INSPIRATION</span><h2>Start with<br />a reason to<br /><em>gather.</em></h2><p>Workshops, open mics, game nights, big conversations — the best campus memories start somewhere.</p><div className="aside-rule" /><span className="aside-note">YOUR CAMPUS IS BETTER<br />WHEN YOU’RE IN IT.</span></aside></div></main>;
}
