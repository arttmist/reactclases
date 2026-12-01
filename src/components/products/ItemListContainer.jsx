import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useSearch } from "../../context/SearchContext";
import { usePaginacion } from "../../hooks/usePaginacion";
import ItemList from "./ItemList";
import Paginacion from "../Paginacion";
import estilos from "./ItemListContainer.module.css";

const ItemListContainer = () => {
  const { busqueda } = useSearch();
  const hayBusqueda = busqueda.trim().length > 0;

  // 1. Paginación real en Firestore (cuando no se está buscando)
  const {
    elementos: productosPaginados,
    paginaActual,
    totalPaginas,
    cargando: cargandoPagina,
    irAPagina,
  } = usePaginacion({
    db,
    nombreColeccion: "productos",
    tamanoPagina: 6, // Ajustá la cantidad por página según tu diseño
    campoOrden: "nombre",
    direccionOrden: "asc",
  });

  // 2. Catálogo completo para filtrar en tiempo real al escribir en el buscador
  const [todosLosProductos, setTodosLosProductos] = useState([]);
  const [cargandoTodos, setCargandoTodos] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Solo descargamos todos si el usuario empieza a buscar y aún no los tenemos
    if (!hayBusqueda || todosLosProductos.length > 0) return;

    const obtenerTodos = async () => {
      setCargandoTodos(true);
      try {
        const resp = await getDocs(collection(db, "productos"));
        const lista = resp.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }));
        setTodosLosProductos(lista);
      } catch (err) {
        console.error("Error al buscar productos:", err);
        setError("No se pudieron cargar los productos.");
      } finally {
        setCargandoTodos(false);
      }
    };

    obtenerTodos();
  }, [hayBusqueda, todosLosProductos.length]);

  const productosAMostrar = hayBusqueda
    ? todosLosProductos.filter((prod) =>
        prod.nombre?.toLowerCase().includes(busqueda.toLowerCase())
      )
    : productosPaginados;

  const cargando = hayBusqueda ? cargandoTodos : cargandoPagina;

  if (cargando) {
    return <div className={estilos.statusMessage}>Cargando productos...</div>;
  }

  if (error) {
    return <div className={estilos.statusMessage}>Error: {error}</div>;
  }

  return (
    <section className={estilos.container}>
      <h1>Productos</h1>

      {productosAMostrar.length === 0 ? (
        <div className={estilos.statusMessage}>
          {hayBusqueda
            ? `No se encontraron productos que coincidan con "${busqueda}".`
            : "No hay productos disponibles."}
        </div>
      ) : (
        <>
          <ItemList productos={productosAMostrar} />

          {/* Mostramos el paginador solo cuando se navega el catálogo completo */}
          {!hayBusqueda && (
            <Paginacion
              paginaActual={paginaActual}
              totalPaginas={totalPaginas}
              alCambiarPagina={irAPagina}
              deshabilitado={cargandoPagina}
            />
          )}
        </>
      )}
    </section>
  );
};

export default ItemListContainer;