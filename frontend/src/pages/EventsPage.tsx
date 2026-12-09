import { useEffect, useState } from "react";
import DataState from "../components/ui/DataState";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";
import { useEvents } from "../context/EventsContext";
import { categories } from "../types/campus-event";
import type { Category } from "../types/campus-event";

function EventsPage() {
  const { events, loading, error, loadEvents } = useEvents();
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");

  useEffect(() => {
    void loadEvents({
      search: searchText.trim() || undefined,
      category: category || undefined,
    });
  }, [searchText, category, loadEvents]);

  return (
    <>
      <h2 className="bolum-baslik">Etkinlikler</h2>
      <EventFilter
        searchText={searchText}
        onSearchChange={setSearchText}
        category={category}
        onCategoryChange={setCategory}
        categories={categories}
      />
      <DataState
        loading={loading}
        error={error}
        empty={events.length === 0}
        emptyText={
          searchText || category
            ? "Aramanıza uygun etkinlik bulunamadı."
            : "Henüz etkinlik yok."
        }
      >
        <p className="sonuc" aria-live="polite">
          {events.length} etkinlik listeleniyor.
        </p>
        <EventList events={events} />
      </DataState>
    </>
  );
}

export default EventsPage;