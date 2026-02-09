import { useState } from "react";
import "../styles/lifeskills.css";

const tabs = [
  { id: "intro", title: "👋 Introduce Yourself" },
  { id: "phone", title: "📞 Phone Practice" },
  { id: "polite", title: "🙏 Polite Sentences" },
  { id: "meet", title: "🤝 Meeting People" },
  { id: "body", title: "😎 Body Language" },
];

const LifeSkills: React.FC = () => {
  const [activeTab, setActiveTab] = useState("intro");

  return (
    <div className="lifeskills-container">
      <h1 className="lifeskills-title">🧠 Smart Life Skills</h1>
      <p className="lifeskills-subtitle">
        Learn how to behave, talk & feel confident in real life 🌍
      </p>

      {/* Tabs */}
      <div className="lifeskills-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`lifeskills-tab ${
              activeTab === tab.id ? "active" : ""
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.title}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="lifeskills-content">
        {activeTab === "intro" && <Introduce />}
        {activeTab === "phone" && <Phone />}
        {activeTab === "polite" && <Polite />}
        {activeTab === "meet" && <Meet />}
        {activeTab === "body" && <Body />}
      </div>
    </div>
  );
};

export default LifeSkills;

/* ================= TAB CONTENT ================= */

const Introduce = () => (
  <div className="skill-card">
    <h2>👋 Introducing Yourself</h2>

    <div className="skill-block good">
      <h3>✅ Good Way</h3>
      <p>Hello, my name is Rahul.</p>
      <p>I am from Nashik.</p>
      <p>I am studying in 10th standard.</p>
      <p>Nice to meet you.</p>
    </div>

    <div className="skill-block tip">
      <h3>💡 Tips</h3>
      <ul>
        <li>Smile while speaking 😊</li>
        <li>Speak slowly and clearly</li>
        <li>Look into the eyes 👀</li>
      </ul>
    </div>

    <div className="skill-block practice">
      <h3>🎤 Practice</h3>
      <p>"Hello, my name is ______."</p>
      <p>"I am from ______."</p>
    </div>
  </div>
);

const Phone = () => (
  <div className="skill-card">
    <h2>📞 Phone Call Practice</h2>

    <p><b>Situation:</b> Calling to ask about job interview.</p>

    <div className="skill-block good">
      <p>👤 You: Hello sir, may I speak to Mr. Sharma?</p>
      <p>☎ Other: Yes, speaking.</p>
      <p>👤 You: I am calling regarding the interview tomorrow.</p>
      <p>☎ Other: Yes, please come at 10 AM.</p>
      <p>👤 You: Thank you very much, sir.</p>
    </div>

    <div className="skill-block tip">
      <h3>💡 Tips</h3>
      <ul>
        <li>Speak politely</li>
        <li>Don’t speak too fast</li>
        <li>Say thank you before ending</li>
      </ul>
    </div>
  </div>
);

const Polite = () => (
  <div className="skill-card">
    <h2>🙏 Polite Sentences</h2>

    <div className="skill-block good">
      <p>Please help me.</p>
      <p>Excuse me, may I come in?</p>
      <p>Sorry for the mistake.</p>
      <p>Thank you very much.</p>
    </div>

    <div className="skill-block practice">
      <h3>🎤 Practice</h3>
      <p>Say these loudly with smile 😊</p>
    </div>
  </div>
);

const Meet = () => (
  <div className="skill-card">
    <h2>🤝 Meeting New People</h2>

    <div className="skill-block good">
      <p>Hello, nice to meet you.</p>
      <p>What is your name?</p>
      <p>Where are you from?</p>
      <p>What do you do?</p>
    </div>

    <div className="skill-block tip">
      <ul>
        <li>Shake hands confidently 🤝</li>
        <li>Smile 😊</li>
        <li>Listen carefully</li>
      </ul>
    </div>
  </div>
);

const Body = () => (
  <div className="skill-card">
    <h2>😎 Body Language Tips</h2>

    <div className="skill-block good">
      <p>✔ Stand straight</p>
      <p>✔ Eye contact</p>
      <p>✔ Smile naturally</p>
      <p>✔ Nod while listening</p>
    </div>

    <div className="skill-block tip">
      <h3>❌ Don’t Do</h3>
      <p>✖ Don’t look down</p>
      <p>✖ Don’t cross arms</p>
      <p>✖ Don’t fidget</p>
    </div>
  </div>
);
