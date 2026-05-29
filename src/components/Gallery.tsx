import styles from "../app/page.module.css";

export default function Gallery() {
  return (
    <section id="gallery" className={styles.gallerySection}>
      <div className={styles.sectionHeader}>
        <h2>Every memory with you feels like home</h2>
        <p>little pieces of us</p>
      </div>

      <div className={styles.galleryGrid}>
        {/* POLAROID 1 */}
        <div className={styles.galleryCard}>
          <div className={styles.polaroidImageArea}>
            <img src="/bry1.jpeg" alt="Bryen 1" />
          </div>
          <span>the warmest smile.</span>
        </div>

        {/* POLAROID 2 (Bisa kamu ganti filenya jadi bryen2.jpeg nanti) */}
        <div className={styles.galleryCard}>
          <div className={styles.polaroidImageArea}>
            <img src="/bry2.jpeg" alt="Bryen 2" />
          </div>
          <span>forever us</span>
        </div>

        {/* POLAROID 3 (Bisa kamu ganti filenya jadi bryen3.jpeg nanti) */}
        <div className={styles.galleryCard}>
          <div className={styles.polaroidImageArea}>
            <img src="/bry3.jpeg" alt="Bryen 3" />
          </div>
          <span>love looks like this</span>
        </div>

        <div className={styles.galleryCard}>
          <div className={styles.polaroidImageArea}>
            <img src="/bry4.jpeg" alt="Bryen 3" />
          </div>
          <span>quiet happiness</span>
        </div>
        <div className={styles.galleryCard}>
          <div className={styles.polaroidImageArea}>
            <img src="/bry5.jpeg" alt="Bryen 3" />
          </div>
          <span>hidden joy</span>
        </div>
        <div className={styles.galleryCard}>
          <div className={styles.polaroidImageArea}>
            <img src="/bry7.jpeg" alt="Bryen 3" />
          </div>
          <span>happy hearts</span>
        </div>
      </div>
    </section>
  );
}
