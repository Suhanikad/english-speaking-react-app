interface Task {
  id: number;
  title: string;
  emoji: string;
}

interface Props {
  task: Task;
  locked: boolean;
  completed: boolean;
  onComplete: () => void;
}

const ConfidenceTaskCard = ({ task, locked, completed, onComplete }: Props) => {
  return (
    <div className="task-card">
      <div className="task-emoji">
        {task.emoji} {locked ? "🔒" : completed ? "🔓" : ""}
      </div>

      <h3>{task.title}</h3>

      <button
        className="record-btn"
        disabled={locked}
        onClick={onComplete}
      >
        🎥 Record Video
      </button>
    </div>
  );
};

export default ConfidenceTaskCard;
