import styles from "../app/page.module.css";

export default function Reasons() {
  const notes = [
    "Jangan lupa dan telat makan!.",
    "Selalu libatin tuhan dalam keadaan apapun.",
    "Hati hati terus dimanapun itu okay",
    "Jangan dibiasain ah tidur kemaleman terus, alhasil kan kamu gak morning person, walaupun aku juga",
    "Kerjakan Tugas tugas mu dek",
    "Jangan lupa minum air putih yg cukup, biar selalu terhidrasi",
    "Sesibuk apa pun hari ini, perut tetep harus diisi nomor satu ya.",
    "gatau lagi, i love you dah",
    "sering sering perhatiin pacarnya wkwkwkkw",
  ];

  return (
    <section id="reasons" className={styles.reasonsSection}>
      <div className={styles.reasonsContainer}>
        <h2>Little Reminders</h2>
        <p className={styles.reasonsSub}>
          pls biarin kali ini gue alay? gue sedih bgt pas ketik ini
        </p>
        <div className={styles.notesGrid}>
          {notes.map((note, index) => (
            <div key={index} className={styles.noteItem}>
              <span className={styles.noteNumber}>0{index + 1}</span>
              <p>{note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
