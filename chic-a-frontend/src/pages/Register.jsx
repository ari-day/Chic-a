import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Register() {

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    api.post("/auth/register", {
      correo,
      password  
    }).then(() => {
      alert("Cuenta creada 💕");
      navigate("/login");
    }).catch(() => {
      alert("El correo ya está registrado");
    });
  };

  return (
    <div className="auth-container">
      <h2>Crear cuenta ✨</h2>

      <input
        type="email"
        placeholder="Correo"
        onChange={e => setCorreo(e.target.value)}
      />

      <input
        type="password"
        placeholder="Contraseña"
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>Registrarme</button>
    </div>
  );
}
