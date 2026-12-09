"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { api, getToken } from "../../lib/api";

export default function Header() {
  const pathname = usePathname();
  const params = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState(params.get("q") || "");
  const [modal, setModal] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const syncAuth = () => setLoggedIn(Boolean(getToken()));
    const openLogin = () => setModal(true);
    syncAuth();
    window.addEventListener("campus:auth-changed", syncAuth);
    window.addEventListener("campus:open-login", openLogin);
    return () => {
      window.removeEventListener("campus:auth-changed", syncAuth);
      window.removeEventListener("campus:open-login", openLogin);
    };
  }, []);
  useEffect(() => setQuery(params.get("q") || ""), [params]);

  function search(event: FormEvent) {
    event.preventDefault();
    const next = new URLSearchParams();
    if (query.trim()) next.set("q", query.trim());
    router.push(`/events${next.size ? `?${next}` : ""}`);
  }

  async function signIn(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      if (registering) await api("/auth/register", { method: "POST", body: JSON.stringify({ email, password }) });
      const tokens = await api<{ accessToken: string; refreshToken: string }>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
      localStorage.setItem("campus_access_token", tokens.accessToken);
      localStorage.setItem("campus_refresh_token", tokens.refreshToken);
      setLoggedIn(true); setModal(false); setPassword(""); window.dispatchEvent(new Event("campus:auth-changed")); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Sign in failed."); }
    finally { setBusy(false); }
  }

  return <>
    <header className="site-header"><div className="header-inner">
      <Link href="/" className="brand"><span className="brand-mark">c<span>✳</span></span><span>campus<span className="brand-sub">EVENTS, TOGETHER.</span></span></Link>
      <nav className="main-nav" aria-label="Main navigation"><Link className={pathname === "/" ? "active" : ""} href="/">Home</Link><Link className={pathname.startsWith("/events") ? "active" : ""} href="/events">Discover</Link><Link className={pathname === "/create" ? "active" : ""} href="/create">Host an event</Link></nav>
      <div className="header-tools"><form className="search-form" onSubmit={search}><span>⌕</span><input aria-label="Search events" placeholder="Find your next thing" value={query} onChange={e => setQuery(e.target.value)} /><button aria-label="Submit search">↵</button></form><button className="login-button" onClick={() => { if (loggedIn) { localStorage.removeItem("campus_access_token"); localStorage.removeItem("campus_refresh_token"); setLoggedIn(false); window.dispatchEvent(new Event("campus:auth-changed")); } else setModal(true); }}>{loggedIn ? "Sign out" : "Sign in"}<span>↗</span></button></div>
    </div></header>
    {modal && <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setModal(false); }}><section className="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-title"><button className="modal-close" onClick={() => setModal(false)} aria-label="Close sign in">×</button><span className="eyebrow">GOOD TO HAVE YOU HERE</span><h2 id="login-title">{registering ? "Join your campus." : "Sign in to campus."}</h2><p>{registering ? "Create an account to discover and view campus events." : "Use your account to explore events or publish as an organizer."}</p><form className="stack-form" onSubmit={signIn}><label>Email<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label><label>Password<input type="password" autoComplete={registering ? "new-password" : "current-password"} minLength={8} required value={password} onChange={e => setPassword(e.target.value)} /></label>{error && <p className="form-error">{error}</p>}<button className="button button-dark" disabled={busy}>{busy ? "One moment…" : registering ? "Create account" : "Sign in"}<span>↗</span></button></form><p className="fine-print">{registering ? "New accounts have student access. Organizers and admins can sign in with their assigned account." : "Need a student account?"} {!registering && <button className="modal-switch" onClick={() => { setRegistering(true); setError(""); }}>Create one</button>}{registering && <button className="modal-switch" onClick={() => { setRegistering(false); setError(""); }}>Back to sign in</button>}</p></section></div>}
  </>;
}
