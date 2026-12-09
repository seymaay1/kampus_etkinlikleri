import type { ReactNode } from "react";

interface Props {
  loading: boolean;
  error: string;
  empty: boolean;
  emptyText?: string;
  children: ReactNode;
}

function DataState({
  loading,
  error,
  empty,
  emptyText = "Henüz etkinlik yok.",
  children,
}: Props) {
  if (loading) return <p className="sonuc">Yükleniyor…</p>;
  if (error)
    return (
      <p className="mesaj mesaj-hata" role="alert">
        {error}
      </p>
    );
  if (empty) return <p className="bos-mesaj">{emptyText}</p>;
  return <>{children}</>;
}

export default DataState;