import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav>
      <NavLink to="/" end>
        Ana Sayfa
      </NavLink>
      <NavLink to="/events">Etkinlikler</NavLink>
      {user ? (
        <>
          <NavLink to="/admin">Yönetim</NavLink>
          <span className="nav-sag">
            <span>{user.name}</span>
            <button type="button" onClick={handleLogout}>
              Çıkış
            </button>
          </span>
        </>
      ) : (
        <>
          <NavLink to="/login">Giriş</NavLink>
          <NavLink to="/register">Kayıt</NavLink>
        </>
      )}
    </nav>
  );
}

export default Navigation;