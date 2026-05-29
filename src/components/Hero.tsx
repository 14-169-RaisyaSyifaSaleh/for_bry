"use client";
import Image from "next/image"; // 1. Import komponen Image Next.js
import styles from "../app/page.module.css";

interface HeroProps {
  changePage: (page: string) => void;
}

export default function Hero({ changePage }: HeroProps) {
  return (
    <section id="home" className={styles.heroSection}>
      {/* SISI KIRI: Teks Ucapan Minimalis */}
      <div className={styles.heroLeft}>
        <div className={styles.heroContent}>
          <p className={styles.heroSub}>hi! welcome</p>
          <h1 className={styles.heroSubTitle}> Bryen Anthony </h1>
          <p className={styles.heroDesc}>
            "You are every good thing I've ever prayed for."
          </p>
          <button
            onClick={() => changePage("quiz")}
            className={styles.btnExplore}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              textAlign: "left",
            }}
          >
            take the test
          </button>
        </div>
      </div>

      {/* SISI KANAN: Foto Bryen */}
      <div className={styles.heroRight}>
        <div className={styles.heroImageWrapper}>
          {/* 2. Ubah tag img biasa menjadi komponen Image Next.js */}
          <Image
            src="/brybg.jpeg"
            alt="Bryen"
            className={styles.heroMainImage}
            width={500} // Tentukan perkiraan lebar gambar dalam pixel
            height={500} // Tentukan perkiraan tinggi gambar dalam pixel
            priority // Tambahkan ini karena gambarnya ada di halaman utama (LCP)
          />
        </div>
      </div>
    </section>
  );
}
