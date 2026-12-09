import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import EventDetail from "../components/events/EventDetail";
import DataState from "../components/ui/DataState";
import { useAuth } from "../context/AuthContext";
import type { CampusEvent } from "../types/campus-event";

function EventDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    setError("");
    setEvent(null);
    getEventById(id)
      .then((data) => {
        if (!cancelled) setEvent(data);
      })
      .catch((err) => {
        if (!cancelled) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <DataState loading={loading} error={error} empty={event === null}>
      {event && (
        <>
          <h2 className="bolum-baslik">{event.title}</h2>
          <EventDetail event={event} canEdit={user !== null && user._id === event.owner} />
        </>
      )}
    </DataState>
  );
}

export default EventDetailPage;