import { useState } from "react";
import "../styles/grammar.css";

const rules = [
  {
    title: "🔹 Use of Is / Am / Are",
    rule: "He, She, It → Is\nI → Am\nYou, We, They → Are",
    marathi: "तो / ती / ते → Is\nमी → Am\nतू / आपण / ते → Are",
    example: "He is a boy.\nI am happy.\nThey are students.",
  },

  {
    title: "🔹 A / An",
    rule: "Consonant sound → A\nVowel sound → An",
    marathi: "व्यंजन आधी → A\nस्वर आधी → An",
    example: "A boy\nA pen\nAn apple\nAn orange",
  },

  {
    title: "🔹 Present Tense (आताचा काळ)",
    rule: "I, You, We, They → Verb\nHe, She, It → Verb + s",
    marathi: "मी, तू, आपण, ते → साधा verb\nतो, ती, ते → verb + s",
    example: "I play.\nYou eat.\nHe plays.\nShe eats.",
  },

  {
    title: "🔹 Past Tense (भूतकाळ)",
    rule: "Verb second form वापरतात",
    marathi: "भूतकाळासाठी verb बदलतो",
    example: "Go → Went\nEat → Ate\nCome → Came",
  },

  {
    title: "🔹 Future Tense (भविष्यकाळ)",
    rule: "Will + Verb वापरतात",
    marathi: "भविष्यासाठी will वापरतात",
    example: "I will come.\nShe will study.",
  },
];


const questions = [
  {
    question: "He ___ going to school.",
    marathi: "तो शाळेत ___ जात आहे.",
    options: ["is", "are", "am"],
    correct: "is",
    meaning: "तो शाळेत जात आहे",
  },
  {
    question: "They ___ playing cricket.",
    marathi: "ते क्रिकेट ___ खेळत आहेत.",
    options: ["is", "are", "was"],
    correct: "are",
    meaning: "ते क्रिकेट खेळत आहेत",
  },
  {
    question: "I ___ a student.",
    marathi: "मी ___ विद्यार्थी आहे.",
    options: ["is", "are", "am"],
    correct: "am",
    meaning: "मी विद्यार्थी आहे",
  },
];

const Grammar: React.FC = () => {
  const [tab, setTab] = useState<"rules" | "quiz">("rules");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  const current = questions[index];

  const checkAnswer = (option: string) => {
    setSelected(option);
    if (option === current.correct) setResult("correct");
    else setResult("wrong");
  };

  const nextQuestion = () => {
    setSelected(null);
    setResult(null);
    setIndex((prev) => (prev + 1) % questions.length);
  };

  return (
    <div className="grammar-container">
      <h1 className="grammar-title">🧠 Fun Grammar Zone</h1>
      <p className="grammar-subtitle">
        Learn rules + practice with fun 😍✨
      </p>

      {/* Tabs */}
      <div className="grammar-tabs">
        <button
          className={tab === "rules" ? "active-tab" : ""}
          onClick={() => setTab("rules")}
        >
          📘 Grammar Rules
        </button>
        <button
          className={tab === "quiz" ? "active-tab" : ""}
          onClick={() => setTab("quiz")}
        >
          🧩 Quiz Practice
        </button>
      </div>

      {/* RULES SECTION */}
      {tab === "rules" && (
        <div className="rules-section">
          {rules.map((r, i) => (
            <div key={i} className="rule-card">
              <h3>{r.title}</h3>
              <p><b>Rule:</b> {r.rule}</p>
              <p><b>मराठी:</b> {r.marathi}</p>
              <p className="example">Example: {r.example}</p>
            </div>
          ))}

          <p className="tip">👉 First understand rules, then try Quiz 😎</p>
        </div>
      )}

      {/* QUIZ SECTION */}
      {tab === "quiz" && (
        <div className="grammar-card">
          <h2>Fill in the blank 👇</h2>

          <p className="english-sentence">{current.question}</p>
          <p className="marathi-sentence">({current.marathi})</p>

          <div className="options">
            {current.options.map((opt) => (
              <button
                key={opt}
                onClick={() => checkAnswer(opt)}
                className={`option-btn ${
                  selected === opt
                    ? opt === current.correct
                      ? "correct"
                      : "wrong"
                    : ""
                }`}
                disabled={selected !== null}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* Feedback */}
          {result === "correct" && (
            <div className="feedback correct-text">
              ✅ Correct! <br />
              <span>Meaning: {current.meaning}</span>
            </div>
          )}

          {result === "wrong" && (
            <div className="feedback wrong-text">
              ❌ Wrong! <br />
              Correct Answer: <span className="green">{current.correct}</span> <br />
              Meaning: {current.meaning}
            </div>
          )}

          {result && (
            <button className="next-btn" onClick={nextQuestion}>
              👉 Next Question
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Grammar;
