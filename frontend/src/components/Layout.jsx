import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import styles from "./Layout.module.css";


function InfoIcon() {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z"
      />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M234.2 8.6c12.3-11.4 31.3-11.4 43.5 0L368 92.3 368 80c0-17.7 14.3-32 32-32l32 0c17.7 0 32 14.3 32 32l0 101.5 37.8 35.1c9.6 9 12.8 22.9 8 35.1S493.2 272 480 272l-16 0 0 176c0 35.3-28.7 64-64 64l-288 0c-35.3 0-64-28.7-64-64l0-176-16 0c-13.2 0-25-8.1-29.8-20.3s-1.6-26.2 8-35.1l224-208zM312 256a56 56 0 1 0 -112 0 56 56 0 1 0 112 0zM144 432c0 8.8 7.2 16 16 16l192 0c8.8 0 16-7.2 16-16 0-44.2-35.8-80-80-80l-64 0c-44.2 0-80 35.8-80 80z"
      />
    </svg>
  );
}

function temaInitiala() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}


function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}


export default function Layout() {
  const [tema, setTema] = useState(temaInitiala);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

 
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  function handleTema() {
    const noua = tema === "dark" ? "light" : "dark";
    setTema(noua);
    document.documentElement.dataset.theme = noua;
  }

  
  function toggleMenu() {
    setMenuOpen((open) => !open);
  }

 
  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className={styles.header}>
        <button
          type="button"
          className={styles.themeToggle}
          onClick={handleTema}
          aria-pressed={tema === "dark"}
        >
          {tema === "dark" ? "Light mode" : "Dark mode"}
        </button>

        <div className={styles.menuColumn}>
          <button
            type="button"
            className={menuOpen ? `${styles.menuBtn} ${styles.menuBtnOpen}` : styles.menuBtn}
            onClick={toggleMenu}
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="main-menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          
          <nav
            id="main-menu"
            className={menuOpen ? `${styles.nav} ${styles.navOpen}` : styles.nav}
            aria-label="Main navigation"
            data-testid="nav"
          >
            <NavLink to="/" end className={navClass} onClick={closeMenu} aria-label="Home" title="Home">
              <HomeIcon />
            </NavLink>
            <NavLink to="/about" className={navClass} onClick={closeMenu} aria-label="About" title="About">
              <InfoIcon />
            </NavLink>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className={styles.footer}>"Web Technology Project" - Fitness Tracking App</footer>
    </>
  );
}