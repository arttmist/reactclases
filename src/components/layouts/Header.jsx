import Nav from "./Nav";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useSearch } from "../../context/SearchContext";
import { useCarrito } from "../../context/CarritoContext";
import styles from "./Header.module.css";

const Header = () => {
  const { user, logout } = useAuth();
  const { busqueda, setBusqueda } = useSearch();
  const { itemsEnCarrito } = useCarrito();
  const totalItems = itemsEnCarrito();
  const navigate = useNavigate();
  const location = useLocation();

  const manejarCambio = (evento) => {
    const valor = evento.target.value;
    setBusqueda(valor);

    // Si el usuario escribe y no está en la page productos, lo llevamos allí
    if (location.pathname !== "/productos") {
      navigate("/productos");
    }
  };

  return (
    <div className={styles.headerWrapper}>
      <header className={styles.headerContainer}>
        {/* Marca */}
        <div className={styles.brandSection}>
          <Link to="/" className={styles.brandLogo}>
            KROMO
          </Link>
        </div>

        {/* Navegación */}
        <div className={styles.centerSection}>
          <Nav />
        </div>

        {/* Barra de Búsqueda */}
        <form
          className={styles.searchForm}
          onSubmit={(evento) => evento.preventDefault()}
        >
          <input
            type="text"
            placeholder="Buscar productos..."
            className={styles.searchInput}
            value={busqueda}
            onChange={manejarCambio}
          />
          {busqueda && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={() => setBusqueda("")}
              aria-label="Limpiar búsqueda"
            >
              ✕
            </button>
          )}
        </form>

        {/* Zona de Usuario y Carrito */}
        <div className={styles.rightSection}>
          {user ? (
            <div className={styles.authGroup}>
              {user.rol === "admin" && (
                <Link to="/panel" className={styles.panelLink}>
                  Panel
                </Link>
              )}
              <span className={styles.greeting}>¡Hola, {user.nombre}!</span>
              <button onClick={logout} className={styles.logoutBtn}>
                Cerrar Sesión
              </button>
            </div>
          ) : (
            <Link to="/login" className={styles.loginBtn}>
              Iniciar Sesión
            </Link>
          )}

          <Link to="/carrito" className={styles.cartLink} aria-label="Carrito de compras">
            <span className={styles.cartIcon}>🛒</span>
            {totalItems > 0 && (
              <span className={styles.cartBadge}>{totalItems}</span>
            )}
          </Link>
        </div>
      </header>
    </div>
  );
};

export default Header;