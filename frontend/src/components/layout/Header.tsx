import { useEffect } from "react";
import { matchPath, useLocation } from "react-router-dom";

interface HeaderInfo {
  heading: string;
  subtitle: string;
}

function getHeaderInfo(pathname: string): HeaderInfo {
  if (pathname === "/")
    return {
      heading: "Kampüs Etkinlikleri",
      subtitle: "Fakültedeki seminer, atölye ve söyleşileri tek yerden takip edin.",
    };
  if (pathname === "/events")
    return { heading: "Tüm Etkinlikler", subtitle: "Kampüste düzenlenen tüm etkinlikler." };
  if (pathname === "/login")
    return { heading: "Giriş Yap", subtitle: "Hesabınla giriş yap." };
  if (pathname === "/register")
    return { heading: "Kayıt Ol", subtitle: "Yeni hesap oluştur." };
  if (pathname === "/forgot-password")
    return { heading: "Şifremi Unuttum", subtitle: "Şifre yenileme bağlantısı iste." };
  if (pathname === "/admin")
    return { heading: "Etkinlik Yönetimi", subtitle: "Etkinlikleri ekle, düzenle ve sil." };
  if (pathname === "/admin/new")
    return { heading: "Etkinlik Ekle", subtitle: "Yeni bir etkinlik oluştur." };
  if (matchPath("/events/:id", pathname))
    return { heading: "Etkinlik Detayı", subtitle: "Etkinliğin tüm bilgileri." };
  if (matchPath("/admin/:id/edit", pathname))
    return { heading: "Etkinlik Güncelle", subtitle: "Etkinlik bilgilerini düzenle." };
  return { heading: "Sayfa bulunamadı", subtitle: "Aradığınız sayfa yok." };
}

function Header() {
  const { pathname } = useLocation();
  const { heading, subtitle } = getHeaderInfo(pathname);

  useEffect(() => {
    document.title = heading;
  }, [heading]);

  return (
    <header className="site-header">
      <h1>{heading}</h1>
      <p>{subtitle}</p>
    </header>
  );
}

export default Header;