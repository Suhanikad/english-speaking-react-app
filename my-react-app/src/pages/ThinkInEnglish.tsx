import { useState } from "react";
import { thinkData } from "../data/thinkInEnglishData";
import "../styles/thinkinenglish.css";

export default function ThinkInEnglish() {
  const [level, setLevel] = useState<"easy" | "medium">("easy");
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<"correct" | "wrong" | "">("");

  const current = thinkData[level][index];

  const checkAnswer = () => {
    const userAnswer = input.trim().toLowerCase();
    const correctAnswer = current.answer.trim().toLowerCase();

    if (userAnswer === correctAnswer) {
      setResult("correct");
    } else {
      setResult("wrong");
    }
  };

  const nextSentence = () => {
    setResult("");
    setInput("");
    setIndex((prev) => (prev + 1) % thinkData[level].length);
  };

  return (
    <div className="think-container">
      <h1>🔁 Think in English</h1>
      <p className="subtitle">Think in Marathi → Speak in English 🧠🔥</p>

      {/* Level Selector */}
      <div className="level-buttons">
        <button
          className={level === "easy" ? "active" : ""}
          onClick={() => {
            setLevel("easy");
            setIndex(0);
            setResult("");
          }}
        >
          Easy
        </button>

        <button
          className={level === "medium" ? "active" : ""}
          onClick={() => {
            setLevel("medium");
            setIndex(0);
            setResult("");
          }}
        >
          Medium
        </button>
      </div>

      {/* Sentence Card */}
      <div className="sentence-card">
        <h2>🟢 Marathi Sentence</h2>
        <p className="marathi">{current.marathi}</p>

        <input
          type="text"
          placeholder="Type English sentence here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <div className="buttons">
          <button onClick={checkAnswer}>Check Answer</button>
          <button onClick={nextSentence}>Next ➡️</button>
        </div>

        {/* RESULT FEEDBACK 🔥 */}
        {result === "correct" && (
          <div className="answer-box success">
            🎉 Correct! Very good! <br />
            <strong>{current.answer}</strong>
          </div>
        )}

        {result === "wrong" && (
          <div className="answer-box error">
            ❌ Wrong answer <br />
            <span>Correct sentence is:</span>
            <strong>{current.answer}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
