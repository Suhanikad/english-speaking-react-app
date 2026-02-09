import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Grammar from "./pages/Grammar";
import DailyWords from "./pages/DailyWords";
import RolePlayWorld from "./pages/RolePlayWorld";
import ThinkInEnglish from "./pages/ThinkInEnglish";
import ConfidenceBuilding from "./pages/ConfidenceBuilding";
import LifeSkills from "./pages/LifeSkills";
import StoryReading from "./pages/StoryReading";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/grammar" element={<Grammar />} />
        <Route path="/daily-words" element={<DailyWords />} />
        <Route path="/think-english" element={<ThinkInEnglish />} />
        <Route path="/role-play" element={<RolePlayWorld />} />
        <Route path="/confidence" element={<ConfidenceBuilding />} />
<Route path="/lifeskills" element={<LifeSkills />} />
<Route path="/story-reading" element={<StoryReading />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
