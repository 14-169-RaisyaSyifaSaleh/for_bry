"use client";
import { useState, useRef, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Gallery from "../components/Gallery";
import Reasons from "../components/Reasons";
import Quiz from "../components/Quiz";
import styles from "./page.module.css";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("home");

  // State global untuk status musik
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const SECRET_KEY = "250105";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === SECRET_KEY) {
      setIsLoggedIn(true);
    } else {
      setError("Wrong key ");
    }
  };

  const handlePageChange = (page: string) => {
    setActivePage(page);
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.log("Musik butuh interaksi klik user pertama kali:", err);
      });
    }
    setIsPlaying(!isPlaying);
  };

  if (!isLoggedIn) {
    return (
      <div className={styles.loginContainer}>
        <div className={styles.loginBox}>
          <h2>Enter Secret Key</h2>
          <p>hint: ah harusnya mah tau</p>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=""
              className={styles.loginInput}
            />
            <button type="submit" className={styles.btnMinimalist}>
              Unlock
            </button>
          </form>
          {error && <p className={styles.errorText}>{error}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.mainWrapper}>
      {/* Element audio global */}
      <audio ref={audioRef} src="/our-song.mp3" loop />

      <Navbar changePage={handlePageChange} activePage={activePage} />

      {/* TOMBOL AUDIO FLOATING GLOBAL DI ATAS (KANAN) */}
      <div
        style={{
          position: "fixed",
          top: "95px" /* Di bawah navbar sedikit biar rapi */,
          left: "5%" /* Sejajar pembatas kanan konten menu */,
          zIndex: 2000,
          display: "flex",
          alignItems: "center",
        }}
      >
        <button
          onClick={toggleMusic}
          style={{
            background:
              "rgba(255, 245, 246, 0.9)" /* Sedikit transparan biar aesthetic */,
            backdropFilter: "blur(4px)",
            border: "1px solid #ffbcca",
            borderRadius: "50px",
            padding: "8px 18px",
            cursor: "pointer",
            fontSize: "0.8rem",
            color: "#ff8fa3",
            fontWeight: "600",
            boxShadow: "0 4px 15px rgba(255, 143, 177, 0.15)",
            transition: "0.3s",
          }}
        >
          {isPlaying ? "Pause This Song" : " Play This Song"}
        </button>
      </div>

      <main className={styles.contentArea}>
        {activePage === "home" && <Hero changePage={handlePageChange} />}
        {activePage === "gallery" && <Gallery />}
        {activePage === "reasons" && <Reasons />}
        {activePage === "quiz" && <Quiz />}
      </main>

      <footer className={styles.footer}>
        <p>© created with love, echak.</p>
      </footer>
    </div>
  );
}
