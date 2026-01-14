import { useState, useContext } from "react";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    api.post("/auth/login", { correo, password })
      .then(res => {
        const data = res.data;

        const user = {
          id: data.userId,  
          correo: data.correo,
          rol: data.rol
        };

        login(user);
        
        if (data.rol === "ADMIN") {
          navigate("/admin");  
        } else {
          navigate("/");
        }
      })
      .catch(() => alert("Credenciales incorrectas"));
  };

  return (
    <div className="auth-container">
      <h2>Iniciar sesión 💕</h2>

      <input
        type="email"
        placeholder="Correo"
        value={correo}
        onChange={e => setCorreo(e.target.value)}
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Entrar</button>
    </div>
  );
}