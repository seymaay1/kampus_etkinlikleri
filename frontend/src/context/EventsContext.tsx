import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import * as eventService from "../api/event-service";
import type { EventQuery } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent, EventFormData } from "../types/campus-event";
import { toPayload } from "../utils/event-payload";

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  loadEvents: (query?: EventQuery) => Promise<void>;
  addEvent: (data: EventFormData) => Promise<void>;
  updateEvent: (id: string, data: EventFormData) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const lastRequest = useRef(0);

  // Listeyi API'den getirir. Eski (geç gelen) yanıt yenisini ezmesin diye sayaç var.
  const loadEvents = useCallback(async (query: EventQuery = {}) => {
    const id = ++lastRequest.current;
    setLoading(true);
    setError("");
    try {
      const data = await eventService.getEvents(query);
      if (id === lastRequest.current) setEvents(data);
    } catch (err) {
      if (id === lastRequest.current) setError(getErrorMessage(err));
    } finally {
      if (id === lastRequest.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  // Önce API, sonra state
  async function addEvent(data: EventFormData) {
    const created = await eventService.createEvent(toPayload(data));
    setEvents((prev) => [...prev, created]);
  }

  async function updateEvent(id: string, data: EventFormData) {
    const updated = await eventService.updateEvent(id, toPayload(data));
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
  }

  async function deleteEvent(id: string) {
    await eventService.deleteEvent(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{ events, loading, error, loadEvents, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const value = useContext(EventsContext);
  if (value === null) throw new Error("EventsProvider yok");
  return value;
}