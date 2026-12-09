import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import EventForm from "../components/forms/EventForm";
import DataState from "../components/ui/DataState";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import type { CampusEvent } from "../types/campus-event";
import { apiToInput } from "../utils/format-date";

function EditEventPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { updateEvent } = useEvents();
  const navigate = useNavigate();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    setError("");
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

  const sahibi = event !== null && user !== null && event.owner === user._id;

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
      <DataState loading={loading} error={error} empty={event === null}>
        {event && !sahibi && (
          <p className="mesaj mesaj-hata" role="alert">
            Bu etkinlik size ait değil.
          </p>
        )}
        {event && sahibi && (
          <EventForm
            initialData={{
              title: event.title,
              category: event.category,
              date: apiToInput(event.date),
              time: event.time,
              location: event.location,
              capacity: String(event.capacity),
              description: event.description,
            }}
            submitText="Güncelle"
            submittingText="Güncelleniyor…"
            onSubmit={async (data) => {
              await updateEvent(event._id, data);
              navigate("/admin");
            }}
          />
        )}
      </DataState>
    </>
  );
}

export default EditEventPage;