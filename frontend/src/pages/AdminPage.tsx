import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import DataState from "../components/ui/DataState";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import { formatDate } from "../utils/format-date";

function AdminPage() {
  const { user } = useAuth();
  const { events, loading, error, loadEvents, deleteEvent } = useEvents();
  const [actionError, setActionError] = useState("");

  // Yönetimde her zaman tam liste
  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) return;
    setActionError("");
    try {
      await deleteEvent(id); // önce API, sonra state
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Yönetimi</h2>
      <Link className="buton" to="/admin/new">
        + Yeni etkinlik
      </Link>

      {actionError && (
        <p className="mesaj mesaj-hata" role="alert">
          {actionError}
        </p>
      )}

      <DataState loading={loading} error={error} empty={events.length === 0}>
        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => {
              const sahibi = user !== null && event.owner === user._id;
              return (
                <tr key={event._id}>
                  <td data-baslik="Etkinlik">{event.title}</td>
                  <td data-baslik="Tarih">{formatDate(event.date)}</td>
                  <td data-baslik="Kategori">{event.category}</td>
                  <td data-baslik="İşlemler" className="islemler">
                    {sahibi ? (
                      <>
                        <Link className="buton" to={`/admin/${event._id}/edit`}>
                          Düzenle
                        </Link>
                        <button
                          type="button"
                          className="buton-sil"
                          onClick={() => handleDelete(event._id, event.title)}
                        >
                          Sil
                        </button>
                      </>
                    ) : (
                      <span>Başkasına ait</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </DataState>
    </>
  );
}

export default AdminPage;