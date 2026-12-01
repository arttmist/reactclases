import { Link } from 'react-router-dom';
import styles from './Nav.module.css';

const Nav = () => {

  return (
    <nav className={styles.navContainer}>
      <ul className={styles.navList}>
        <li>
          <Link to="/accesorios" className={styles.navLink}>
            Accesorios
          </Link>
        </li>
        <li>
          <Link to="/ropa" className={styles.navLink}>
          Ropa
          </Link>
        </li>
        <li>
          <Link to="/otros" className={styles.navLink}>
            Otros
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;