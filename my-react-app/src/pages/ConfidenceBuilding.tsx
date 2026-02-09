import "../styles/confidence.css";
import { useState } from "react";
import LevelSelector from "../components/LevelSelector";
import ConfidenceTaskCard from "../components/ConfidenceTaskCard";
import ConfidenceMeter from "../components/ConfidenceMeter";

const tasks = [
  { id: 1, title: "Introduce Yourself", emoji: "🎤" },
  { id: 2, title: "Talk About Your School", emoji: "🏫" },
  { id: 3, title: "Favourite Subject", emoji: "📚" },
  { id: 4, title: "Tell a Short Story", emoji: "📖" },
  { id: 5, title: "Talk About Your Best Friend", emoji: "🤝" },
  { id: 6, title: "Describe Your Favourite Place", emoji: "🌍" },
  { id: 7, title: "Speak About Your Hobby", emoji: "🎨" },
  { id: 8, title: "What Makes You Happy?", emoji: "😊" },
  { id: 9, title: "Talk for 1 Minute Without Stopping", emoji: "⏱️" },
  { id: 10, title: "Motivate Yourself in English", emoji: "🔥" },

  { id: 11, title: "Describe Your Morning Routine", emoji: "🌅" },
  { id: 12, title: "Talk About Your Family", emoji: "👨‍👩‍👧‍👦" },
  { id: 13, title: "Your Favourite Teacher", emoji: "👩‍🏫" },
  { id: 14, title: "What Do You Want to Become?", emoji: "🚀" },
  { id: 15, title: "Describe Your Classroom", emoji: "🏫" },
  { id: 16, title: "Talk About Your Favourite Food", emoji: "🍎" },
  { id: 17, title: "Speak About Your Favourite Festival", emoji: "🎉" },
  { id: 18, title: "Describe Your Best Day Ever", emoji: "🌈" },
  { id: 19, title: "Talk About Your Strength", emoji: "💪" },
  { id: 20, title: "Talk About Something You Are Proud Of", emoji: "🏆" },

  { id: 21, title: "Describe a Picture Around You", emoji: "🖼️" },
  { id: 22, title: "Talk About Your Favourite Game", emoji: "⚽" },
  { id: 23, title: "Speak About Your Favourite Movie", emoji: "🎬" },
  { id: 24, title: "Describe Your Best Memory", emoji: "💭" },
  { id: 25, title: "Talk About Your School Bag", emoji: "🎒" },
  { id: 26, title: "Explain a Rule You Follow", emoji: "📏" },
  { id: 27, title: "Talk About Your Favourite Book", emoji: "📘" },
  { id: 28, title: "Describe Your Dream House", emoji: "🏠" },
  { id: 29, title: "Talk About a Challenge You Faced", emoji: "🧗" },
  { id: 30, title: "Speak About Your Role Model", emoji: "⭐" },

  { id: 31, title: "Describe Your Favourite Animal", emoji: "🐶" },
  { id: 32, title: "Talk About Your Favourite Song", emoji: "🎵" },
  { id: 33, title: "Speak About Your Favourite App", emoji: "📱" },
  { id: 34, title: "Describe Your School Playground", emoji: "🏃" },
  { id: 35, title: "Talk About a Funny Moment", emoji: "😂" },
  { id: 36, title: "Speak About a Person You Admire", emoji: "❤️" },
  { id: 37, title: "Describe Your Favourite Teacher’s Class", emoji: "📝" },
  { id: 38, title: "Talk About Your Weekend", emoji: "📆" },
  { id: 39, title: "Speak About Your Favourite Color", emoji: "🎨" },
  { id: 40, title: "Talk About a Good Habit", emoji: "🌱" },

  { id: 41, title: "Describe a Place You Want to Visit", emoji: "✈️" },
  { id: 42, title: "Talk About Your Favourite Sport Player", emoji: "🏅" },
  { id: 43, title: "Speak About Your Dream Job", emoji: "💼" },
  { id: 44, title: "Describe Your Favourite Teacher", emoji: "🍎" },
  { id: 45, title: "Talk About a Time You Helped Someone", emoji: "🤲" },
  { id: 46, title: "Speak About a Lesson You Learned", emoji: "📖" },
  { id: 47, title: "Describe Your Favourite Subject Class", emoji: "📐" },
  { id: 48, title: "Talk About Your School Friends", emoji: "👫" },
  { id: 49, title: "Speak About Something You Want to Improve", emoji: "🔁" },
  { id: 50, title: "Speak Confidently for 2 Minutes", emoji: "🎯" },
];

const ConfidenceBuilding = () => {
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [completedTaskIds, setCompletedTaskIds] = useState<number[]>([]);

  // 🧠 filter tasks per level
  const visibleTasks = tasks.filter((task) => {
    if (selectedLevel === 1) return task.id <= 10;
    if (selectedLevel === 2) return task.id > 10 && task.id <= 30;
    return task.id > 20;
  });

  const level1Completed = completedTaskIds.filter((id) => id <= 10).length === 10;
  const level2Completed =
    completedTaskIds.filter((id) => id > 10 && id <= 30).length === 20;

  const isLocked =
    (selectedLevel === 2 && !level1Completed) ||
    (selectedLevel === 3 && !level2Completed);

  return (
    <div className="confidence-container">
      <h1 className="confidence-title">Confidence Building 🎤</h1>
      <p className="confidence-subtitle">
        Speak freely, mistakes are welcome 😊
      </p>

      <LevelSelector
        selectedLevel={selectedLevel}
        onSelectLevel={setSelectedLevel}
      />

      <div className="task-grid">
        {visibleTasks.map((task) => (
          <ConfidenceTaskCard
            key={task.id}
            task={task}
            locked={isLocked}
            completed={completedTaskIds.includes(task.id)}
            onComplete={() =>
              setCompletedTaskIds((prev) =>
                prev.includes(task.id) ? prev : [...prev, task.id]
              )
            }
          />
        ))}
      </div>

      <ConfidenceMeter />
    </div>
  );
};

export default ConfidenceBuilding;
