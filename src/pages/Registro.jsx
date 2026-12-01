import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from "./Registro.module.css";

const Registro = () => {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const { signup } = useAuth();

  const manejarSubmit = async (evento) => {
    evento.preventDefault();
    setError(null);

    try {
      // Registramos en Auth y guardamos nombre/apellido en Firestore desde AuthContext
      await signup(email, password, nombre, apellido);

      // Redirigimos al inicio
      navigate("/");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        const quiereLoguearse = window.confirm(
          "Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?"
        );

        if (quiereLoguearse) {
          navigate("/login");
        } else {
          navigate("/");
        }
      } else {
        setError(
          "Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente."
        );
        console.error("Error en el registro:", error.message);
      }
    }
  };

  return (
    <div className={styles.contenedor}>
      <div className={styles.tarjeta}>
        <h2 className={styles.titulo}>Crear una nueva cuenta</h2>
        <form onSubmit={manejarSubmit} className={styles.formulario}>
          <div className={styles.campo}>
            <label className={styles.label}>Nombre</label>
            <input
              type="text"
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
              className={styles.input}
              required
            />
          </div>
          <div className={styles.campo}>
            <label className={styles.label}>Apellido</label>
            <input
              type="text"
              value={apellido}
              onChange={(evento) => setApellido(evento.target.value)}
              className={styles.input}
              required
            />
          </div>
          <div className={styles.campo}>
            <label className={styles.label}>Correo Electrónico</label>
            <input
              type="email"
              value={email}
              onChange={(evento) => setEmail(evento.target.value)}
              className={styles.input}
              required
            />
          </div>
          <div className={styles.campo}>
            <label className={styles.label}>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(evento) => setPassword(evento.target.value)}
              className={styles.input}
              required
              placeholder="Mínimo 6 caracteres"
            />
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.boton}>
            Registrarse
          </button>
        </form>
      </div>
    </div>
  );
};

export default Registro;