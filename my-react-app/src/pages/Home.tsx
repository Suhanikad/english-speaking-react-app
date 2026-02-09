import { useNavigate } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>UDAAN</h1>
          <h2>Speak English Confidently</h2>
          <p>Practice daily. Think in English. Build confidence.</p>

         <div className="hero-buttons">
  <button
    className="login-btn"
    onClick={() => navigate("/login")}
  >
    Login
  </button>

  <button
    className="signup-btn"
    onClick={() => navigate("/signup")}
  >
    Sign Up
  </button>
</div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="about">
        <h2>Why Choose Us?</h2>
        <div className="about-points">
          <div>✔ Daily English Practice</div>
          <div>✔ Confidence Building Activities</div>
          <div>✔ Real-Life Role Plays</div>
          <div>✔ Simple Grammar Lessons</div>
        </div>
      </section>

      {/* PATH (UNCHANGED) */}
      <section className="path">
        <h2>Your Learning Path</h2>
        <div className="path-row">
          <div className="path-card" onClick={() => navigate("/daily-words")}>
            <span>STEP 1</span>
            <h3>Daily Words</h3>
            <p>Improve vocabulary daily</p>
          </div>

          <div className="path-card" onClick={() => navigate("/grammar")}>
            <span>STEP 2</span>
            <h3>Grammar</h3>
            <p>Understand basics clearly</p>
          </div>

          <div className="path-card" onClick={() => navigate("/think-english")}>
            <span>STEP 3</span>
            <h3>Think in English</h3>
            <p>Stop translating in your head</p>
          </div>

          <div className="path-card" onClick={() => navigate("/role-play")}>
            <span>STEP 4</span>
            <h3>Role Play World</h3>
            <p>Practice real-life conversations</p>
          </div>
        </div>
      </section>

      {/* ✅ WHAT YOU’LL LEARN – FIXED */}
      <section className="projects">
        <h2>What You’ll Learn</h2>
        <div className="project-grid">
          <div
            className="project-card"
            onClick={() => navigate("/confidence")}
          >
            🧠 Confidence Building
          </div>

          <div
            className="project-card"
            onClick={() => navigate("/lifeskills")}
          >
            🌱 Life Skills
          </div>

          <div
            className="project-card"
            onClick={() => navigate("/story-reading")}
          >
            📘 Story Reading
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div>10K+ Learners</div>
        <div>30 Days Practice</div>
        <div>100+ Exercises</div>
      </section>

      <footer className="footer">
        © 2026 Speak English App
      </footer>
    </div>
  );
};

export default Home;
