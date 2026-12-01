import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; 
import styles from "./Login.module.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  // usamos el custom hook
  const { login } = useAuth(); 

  const manejarLogin = async (evento) => {
    evento.preventDefault();
    try {
      await login(email, password);
      alert("¡Inicio de sesión exitoso!");
      navigate("/");
    } catch (error) {
      console.error("Error en el login:", error.code, error.message);
      alert("Error: " + error.message);
    }
  };

  return (
    <div className={styles.contenedor}>
      <div className={styles.tarjeta}>
        <h2 className={styles.titulo}>Iniciar Sesión</h2>
        <form onSubmit={manejarLogin} className={styles.formulario}>
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
            className={styles.input}
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(evento) => setPassword(evento.target.value)}
            className={styles.input}
          />
          <button type="submit" className={styles.boton}>
            Ingresar
          </button>
          <p className={styles.textoRegistro}>
            ¿No estás registrado?
            <Link to="/registro" className={styles.enlace}>
              Regístrate
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;