import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUpcomingEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import DataState from "../components/ui/DataState";
import EventList from "../components/events/EventList";
import type { CampusEvent } from "../types/campus-event";

function HomePage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getUpcomingEvents()
      .then((data) => setEvents(data.slice(0, 2)))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <p>
        Bu uygulama, kampüsteki etkinlikleri duyurmak ve öğrencilerin kolayca
        katılabileceği bir etkinlik takvimi oluşturmak amacıyla geliştirilmiştir.
      </p>
      <h2 className="bolum-baslik">Yaklaşan 2 Etkinlik</h2>
      <DataState loading={loading} error={error} empty={events.length === 0}>
        <EventList events={events} />
      </DataState>
      <Link className="buton" to="/events">
        Tüm etkinlikleri gör →
      </Link>
    </>
  );
}

export default HomePage;