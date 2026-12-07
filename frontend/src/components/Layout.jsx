import { NavLink, Outlet } from "react-router-dom";
import styles from "./Layout.module.css";

export default function Layout() {
  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <nav className={styles.nav}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Acasă
          </NavLink>

          <NavLink
            to="/animalele-mele"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Animalele mele
          </NavLink>

          <NavLink
            to="/despre"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            Despre
          </NavLink>
        </nav>
      </header>

      <div className={styles.body}>
        <Outlet />
      </div>
    </div>
  );
}