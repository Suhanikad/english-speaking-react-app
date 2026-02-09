import "../styles/story.css";

type StoryProps = {
  title: string;
  image: string;
  english: string;
  marathi: string;
};

const StoryCard = ({ title, image, english, marathi }: StoryProps) => {
  return (
    <div className="story-card">
      <img src={image} alt={title} className="story-image" />

      <h2 className="story-title">📖 {title}</h2>

      <div className="story-content">
        <div className="story-box english">
          <h3>English</h3>
          <p>{english}</p>
        </div>

        <div className="story-box marathi">
          <h3>मराठी</h3>
          <p>{marathi}</p>
        </div>
      </div>

      <button className="story-btn">Read Again 🔁</button>
    </div>
  );
};

export default StoryCard;
