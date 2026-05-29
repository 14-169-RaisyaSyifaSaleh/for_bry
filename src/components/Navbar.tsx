"use client";
import styles from "../app/page.module.css";

interface NavbarProps {
  changePage: (page: string) => void;
  activePage: string;
}

export default function Navbar({ changePage, activePage }: NavbarProps) {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navLogo} onClick={() => changePage("home")}>
        journey
      </div>
      <div className={styles.navLinksWrapper}>
        <button
          className={activePage === "home" ? styles.activeMenu : ""}
          onClick={() => changePage("home")}
        >
          Home
        </button>
        <button
          className={activePage === "gallery" ? styles.activeMenu : ""}
          onClick={() => changePage("gallery")}
        >
          Gallery
        </button>
        <button
          className={activePage === "reasons" ? styles.activeMenu : ""}
          onClick={() => changePage("reasons")}
        >
          Notes
        </button>
        <button
          className={activePage === "quiz" ? styles.activeMenu : ""}
          onClick={() => changePage("quiz")}
        >
          Gift
        </button>
      </div>
    </nav>
  );
}
