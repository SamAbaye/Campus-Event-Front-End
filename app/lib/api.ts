export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export function getToken() {
  return typeof window === "undefined" ? null : window.localStorage.getItem("campus_access_token");
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.body) headers.set("Content-Type", "application/json");
  const token = getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...init, headers, cache: "no-store" });
  } catch {
    throw new Error("Can’t reach the events service. Check that the API is running and try again.");
  }
  const body = await response.json().catch(() => null);
  if (response.status === 401 && typeof window !== "undefined" && !path.startsWith("/auth/")) {
    const refreshToken = window.localStorage.getItem("campus_refresh_token");
    if (refreshToken) {
      const refreshed = await fetch(`${API_URL}/auth/refresh`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ refreshToken }) }).catch(() => null);
      if (refreshed?.ok) {
        const nextTokens = await refreshed.json() as { accessToken: string; refreshToken: string };
        window.localStorage.setItem("campus_access_token", nextTokens.accessToken);
        window.localStorage.setItem("campus_refresh_token", nextTokens.refreshToken);
        return api<T>(path, init);
      }
      window.localStorage.removeItem("campus_access_token");
      window.localStorage.removeItem("campus_refresh_token");
    }
  }
  if (!response.ok) {
    const message = Array.isArray(body?.message) ? body.message.join(" ") : body?.message;
    throw new Error(response.status === 401 ? "Please sign in to view campus events." : message || `Request failed (${response.status}).`);
  }
  return body as T;
}

export type Session = { id: number; title: string; startAt: string; endAt: string; room: string; mode: string };
export type CampusEvent = { id: number; title: string; description: string; location: string; eventDate: string; category: string; isPublished: boolean; status: string; sessions?: Session[] };
export type EventPage = { items: CampusEvent[]; total: number; page: number; totalPages: number };
