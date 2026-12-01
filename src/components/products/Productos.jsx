import { db } from "../../firebase/config";
import { usePaginacion } from "../../hooks/usePaginacion";
import Paginacion from "../../components/Paginacion";
import Item from "../../components/products/Item";
import styles from './Productos.module.css';

const Productos = () => {
  const {
    elementos: productos,
    paginaActual,
    totalPaginas,
    cargando,
    irAPagina,
  } = usePaginacion({
    db,
    nombreColeccion: "productos",
    tamanoPagina: 6,
    campoOrden: "nombre",
    direccionOrden: "asc",
  });

  if (cargando && productos.length === 0) {
    return <p>Cargando productos...</p>;
  }

  return (
    <div>
      <h1 className={styles.title}>Productos</h1>

      <div className={styles.listaProductos}>
        {productos.length === 0 ? (
          <p>No hay productos disponibles.</p>
        ) : (
          productos.map((prod) => (
            <Item key={prod.id} {...prod} />
          ))
        )}
      </div>

      <Paginacion
        paginaActual={paginaActual}
        totalPaginas={totalPaginas}
        alCambiarPagina={irAPagina}
        deshabilitado={cargando}
      />
    </div>
  );
};

export default Productos;