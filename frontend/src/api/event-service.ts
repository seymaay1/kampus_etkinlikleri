import type { CampusEvent, EventPayload } from "../types/campus-event";
import { api } from "./client";

export interface EventQuery {
  search?: string;
  category?: string;
}

export async function getEvents(query: EventQuery = {}) {
  const res = await api.get<CampusEvent[]>("/events", { params: query });
  return res.data;
}

export async function getUpcomingEvents() {
  const res = await api.get<CampusEvent[]>("/events/upcoming");
  return res.data;
}

export async function getEventById(id: string) {
  const res = await api.get<CampusEvent>(`/events/${id}`);
  return res.data;
}

export async function createEvent(body: EventPayload) {
  const res = await api.post<CampusEvent>("/events", body);
  return res.data;
}

export async function updateEvent(id: string, body: EventPayload) {
  const res = await api.patch<CampusEvent>(`/events/${id}`, body);
  return res.data;
}

export async function deleteEvent(id: string) {
  await api.delete(`/events/${id}`);
}