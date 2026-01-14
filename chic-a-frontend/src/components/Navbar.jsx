import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">Chic-a 💕</Link>

      <div className="nav-links">
        {user ? (
          <>
            
            {user.rol === "USER" && <Link to="/orders">📦 Mis pedidos</Link>}
            {user.rol === "USER" && <Link to="/cart">🛒 Carrito</Link>}
            {user.rol === "ADMIN" && <Link to="/admin">⚙️ Admin</Link>}
            <button onClick={logout}>Salir</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Registro</Link>
          </>
        )}
      </div>
    </nav>
  );
}
