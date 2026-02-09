import { useState } from "react";
import { rolePlayData } from "../data/rolePlayData";
import "../styles/roleplay.css";

export default function RolePlayWorld() {
  const [selected, setSelected] = useState(rolePlayData[0]);

  return (
    <div className="role-container">
      <h1>🎭 Role Play World</h1>
      <p className="subtitle">
        Practice real life English & become fearless 💪🔥
      </p>

      {/* Scenario Buttons */}
      <div className="role-buttons">
        {rolePlayData.map((item) => (
          <button
            key={item.id}
            className={selected.id === item.id ? "active" : ""}
            onClick={() => setSelected(item)}
          >
            {item.title}
          </button>
        ))}
      </div>

      {/* Role Play Card */}
      <div className="role-card">
        <h2>📌 Situation</h2>
        <p className="situation">{selected.situation}</p>

        <h3>💬 Dialogue (Read Aloud)</h3>
        <div className="dialogue-box">
          {selected.dialogue.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>

        <div className="practice-box">
          🎤 Read this loudly and confidently <br />
          🪞 Practice in front of mirror <br />
          💚 Don’t be shy — you are learning!
        </div>
      </div>
    </div>
  );
}
