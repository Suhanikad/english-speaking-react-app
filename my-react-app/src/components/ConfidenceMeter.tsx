import { useState } from "react";

const ConfidenceMeter = () => {
  const [confidence, setConfidence] = useState(3);

  return (
    <div className="confidence-meter">
      <h3>How confident do you feel? ⭐</h3>
      <input
        type="range"
        min="1"
        max="5"
        value={confidence}
        onChange={(e) => setConfidence(Number(e.target.value))}
      />
      <p>Confidence Level: {confidence}</p>
    </div>
  );
};

export default ConfidenceMeter;
