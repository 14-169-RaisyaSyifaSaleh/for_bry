"use client";
import { useState } from "react";
import styles from "../app/page.module.css";

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [essayAnswer, setEssayAnswer] = useState("");

  // State baru untuk mengunci jawaban essay terakhir agar muncul di halaman skor (untuk SS)
  const [submittedEssay, setSubmittedEssay] = useState("");

  // State baru untuk melacak apakah kuis sudah dicentang oleh Bryen
  const [isCheckboxChecked, setIsCheckboxChecked] = useState(false);

  // State melacak interaksi klik pilihan ganda
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isTimingOut, setIsTimingOut] = useState(false);

  const questions = [
    {
      questionText: "Aku paling suka dipanggil…",
      options: ["A. Sayang", "B. Bro", "C. Bestie", "D. Cinta"],
      answer: "A. Sayang",
      isAllCorrect: false,
      isEssay: false,
    },
    {
      questionText: "Tanggal lahir aku...",
      options: [
        "A. 25 Januari",
        "B. 24 September",
        "C. 24 Juni",
        "D. 25 September",
      ],
      answer: "B. 24 September",
      isAllCorrect: false,
      isEssay: false,
    },
    {
      questionText: "Apa love language aku?",
      options: [
        "A. Physical touch",
        "B. Words of affirmation",
        "C. Quality time",
        "D. Gift giving",
      ],
      answer: "C. Quality time",
      isAllCorrect: false,
      isEssay: false,
    },
    {
      questionText: "Tempat yang pengen aku datengin bareng kamu?",
      options: [
        "A. Bali",
        "B. Jepang",
        "C. Bandung",
        "D. Makan ramen dong di kemiling",
      ],
      answer: "D. Makan ramen dong di kemiling",
      isAllCorrect: false,
      isEssay: false,
    },
    {
      questionText: "Siapa yang paling suka bete bete gajelas...",
      options: ["A. Bryen", "B. Bryen", "C. Bryen", "D. Bryen"],
      answer: "",
      isAllCorrect: true,
      isEssay: false,
    },
    {
      questionText: "Tanggal jadian",
      options: [
        "A. 27 Januari 2026",
        "B. 30 Januari 2026",
        "C. 31 Januari 2026",
        "D. 1 Februari 2026",
      ],
      answer: "C. 31 Januari 2026",
      isAllCorrect: false,
      isEssay: false,
    },
    {
      questionText: "Siapa yang lebih cinta lebih sayang",
      options: ["A. Echak", "B. Echak", "C. Echak", "D. Echak"],
      answer: "",
      isAllCorrect: true,
      isEssay: false,
    },
    {
      questionText: "Aku paling suka kalau kita",
      options: [
        "A. Photobooth yukkk",
        "B. Minum racun",
        "C. Makan kecoa",
        "D. Berantem",
      ],
      answer: "A. Photobooth yukkk",
      isAllCorrect: false,
      isEssay: false,
    },
    {
      questionText: "Jadi kapan jalan sama aku? ",
      options: [],
      answer: "",
      isAllCorrect: false,
      isEssay: true,
    },
  ];

  const handleAnswer = (opt: string) => {
    if (isTimingOut) return;

    const current = questions[currentQuestion];
    setSelectedOption(opt);
    setIsTimingOut(true);

    let isCorrect = current.isAllCorrect || opt === current.answer;

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      setSelectedOption(null);
      setIsTimingOut(false);

      const next = currentQuestion + 1;
      if (next < questions.length) {
        setCurrentQuestion(next);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  const handleEssaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!essayAnswer.trim() || !isCheckboxChecked) return;

    // Kunci jawaban essay sekarang ke dalam state agar tidak hilang saat masuk halaman skor
    setSubmittedEssay(essayAnswer.trim());

    // Otomatis tambahkan +1 skor untuk bonus kelulusan jawaban essay
    setScore((prev) => prev + 1);
    setShowResult(true);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setEssayAnswer("");
    setSubmittedEssay(""); // Bersihkan riwayat kunci essay lama
    setSelectedOption(null);
    setIsTimingOut(false);
    setIsCheckboxChecked(false);
  };

  const getButtonClass = (opt: string) => {
    if (selectedOption === null) return styles.optionBtn;
    const current = questions[currentQuestion];

    if (opt === selectedOption) {
      if (current.isAllCorrect || opt === current.answer) {
        return `${styles.optionBtn} ${styles.correctAnswer}`;
      } else {
        return `${styles.optionBtn} ${styles.wrongAnswer}`;
      }
    }

    if (
      !current.isAllCorrect &&
      opt === current.answer &&
      selectedOption !== current.answer
    ) {
      return `${styles.optionBtn} ${styles.correctAnswer}`;
    }
    return styles.optionBtn;
  };

  return (
    <section className={styles.quizSection}>
      <div className={styles.quizBox}>
        <h2>A Little Game For You</h2>

        {showResult ? (
          <div className={styles.resultBox} style={{ width: "100%" }}>
            {/* TAMPILAN SKOR UTAMA */}
            <div
              style={{
                marginBottom: "20px",
                padding: "10px 25px",
                background: "#fff5f6",
                borderRadius: "50px",
                border: "1px solid #ffbcca",
                display: "inline-block",
              }}
            >
              <span
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  color: "#ff8fa3",
                }}
              >
                Final Score: {score} / {questions.length}
              </span>
            </div>

            {score === questions.length ? (
              <div className={styles.giftSuccess} style={{ width: "100%" }}>
                <h3>Yuhuw letsgo! </h3>
                <p className={styles.giftText}>
                  "Selamat! Kamu berhasil menjawab semuanya dengan benar. Kamu
                  berhak mendapatkan hadiah spesial : bisa temuin hadiah
                  kecilnya ketika ketemu aku yah! see you, Pacar. "
                </p>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "#a6958b",
                    marginTop: "15px",
                    fontStyle: "italic",
                  }}
                >
                  Jangan lupa di-screenshot sesuai janji kamu di checklist tadi
                  ya!
                </p>
              </div>
            ) : (
              <div
                className={styles.giftFailure}
                style={{ width: "100%", textAlign: "center" }}
              >
                <h3>Kuis Selesai!</h3>
                <p style={{ marginBottom: "20px" }}>
                  Kenapa salah? kamu udh gak sayang aku lagi. Mau ulang atau aku
                  ngambek berhari hari sayang?
                </p>
                <button
                  className={styles.btnMinimalist}
                  onClick={resetQuiz}
                  style={{ marginBottom: "20px" }}
                >
                  Coba Lagi
                </button>
              </div>
            )}

            {/* KOTAK TAMPILAN JAWABAN ESSAY BRYEN YANG DIKUNCI KHUSUS UNTUK SS */}
            {submittedEssay && (
              <div
                style={{
                  marginTop: "25px",
                  padding: "18px 20px",
                  background: "#ffffff",
                  borderRadius: "12px",
                  border: "1px dashed #ff8fa3",
                  textAlign: "left",
                  width: "100%",
                  boxSizing: "border-box",
                }}
              >
                <h4
                  style={{
                    color: "#ff8fa3",
                    margin: "0 0 8px 0",
                    fontSize: "0.9rem",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  💬 JAWABAN JALAN BRYEN:
                </h4>
                <p
                  style={{
                    color: "#4a3b32",
                    fontStyle: "italic",
                    margin: 0,
                    lineHeight: "1.5",
                    fontSize: "1.05rem",
                    fontWeight: "500",
                  }}
                >
                  "{submittedEssay}"
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className={styles.quizContent}>
            <p className={styles.quizProgress}>
              Question {currentQuestion + 1} of {questions.length}
            </p>
            <p className={styles.quizQuestion}>
              {questions[currentQuestion].questionText}
            </p>

            {questions[currentQuestion].isEssay ? (
              <form
                onSubmit={handleEssaySubmit}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <textarea
                  value={essayAnswer}
                  onChange={(e) => setEssayAnswer(e.target.value)}
                  placeholder="Ketik jawaban kamu di sini yaaa..."
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "15px",
                    borderRadius: "12px",
                    border: "2px solid #ffe5ec",
                    outline: "none",
                    fontFamily: "inherit",
                    fontSize: "1rem",
                    color: "#4a3b32",
                    resize: "none",
                  }}
                  required
                />

                {/* CONTAINER CHECKLIST INSTRUKSI */}
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    textAlign: "left",
                    background: "#fff5f6",
                    padding: "12px 18px",
                    borderRadius: "10px",
                    border: "1px solid #ffe5ec",
                    cursor: "pointer",
                    userSelect: "none",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={isCheckboxChecked}
                    onChange={(e) => setIsCheckboxChecked(e.target.checked)}
                    style={{
                      width: "18px",
                      height: "18px",
                      accentColor: "#ff8fa3",
                      cursor: "pointer",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "0.9rem",
                      color: "#5c4d43",
                      fontWeight: "600",
                      lineHeight: "1.4",
                    }}
                  >
                    Hai sayang, hehehehe tolong kasih tau aku hasilnya ya! love
                    you.
                  </span>
                </label>

                {/* Tombol akan otomatis redup dan tidak bisa diklik kalau belum dicentang */}
                <button
                  type="submit"
                  className={styles.btnMinimalist}
                  style={{
                    alignSelf: "center",
                    opacity: isCheckboxChecked ? 1 : 0.5,
                    cursor: isCheckboxChecked ? "pointer" : "not-allowed",
                    transform: isCheckboxChecked ? "" : "none",
                  }}
                  disabled={!isCheckboxChecked}
                >
                  Submit Jawaban
                </button>
              </form>
            ) : (
              <div className={styles.optionsContainer}>
                {questions[currentQuestion].options.map((opt, i) => (
                  <button
                    key={i}
                    className={getButtonClass(opt)}
                    onClick={() => handleAnswer(opt)}
                    disabled={isTimingOut}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
