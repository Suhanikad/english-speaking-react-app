interface LevelSelectorProps {
  selectedLevel: number;
  onSelectLevel: (level: number) => void;
}

const LevelSelector = ({
  selectedLevel,
  onSelectLevel,
}: LevelSelectorProps) => {
  return (
    <div className="level-selector">
      <button
        className={selectedLevel === 1 ? "active" : ""}
        onClick={() => onSelectLevel(1)}
      >
        Beginner
      </button>

      <button
        className={selectedLevel === 2 ? "active" : ""}
        onClick={() => onSelectLevel(2)}
      >
        Intermediate
      </button>

      <button
        className={selectedLevel === 3 ? "active" : ""}
        onClick={() => onSelectLevel(3)}
      >
        Advanced
      </button>
    </div>
  );
};

export default LevelSelector;
