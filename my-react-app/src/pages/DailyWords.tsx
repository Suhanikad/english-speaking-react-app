import "../styles/dailywords.css";

const wordData: Record<string, { word: string; meaning: string; sentence: string }[]> = {
  School: [
    { word: "Attend", meaning: "हजर राहणे", sentence: "I attend school daily." },
    { word: "Homework", meaning: "गृहपाठ", sentence: "I finish my homework on time." },
    { word: "Respect", meaning: "आदर", sentence: "Respect your teachers." },
    { word: "Discipline", meaning: "शिस्त", sentence: "Discipline makes life better." },
    { word: "Uniform", meaning: "शालेय गणवेश", sentence: "Wear your uniform properly." },
    { word: "Library", meaning: "ग्रंथालय", sentence: "The library is silent." },
    { word: "Classroom", meaning: "वर्गखोली", sentence: "The classroom is clean." },
    { word: "Teacher", meaning: "शिक्षक", sentence: "My teacher is kind." },
    { word: "Student", meaning: "विद्यार्थी", sentence: "Every student must study." },
    { word: "Exam", meaning: "परीक्षा", sentence: "I am preparing for the exam." },
    { word: "Result", meaning: "निकाल", sentence: "My result is good." },
    { word: "Practice", meaning: "सराव", sentence: "Practice makes perfect." },
    { word: "Focus", meaning: "एकाग्रता", sentence: "Focus on your studies." },
    { word: "Learn", meaning: "शिकणे", sentence: "We learn new things daily." },
    { word: "Share", meaning: "वाटणे", sentence: "Share your knowledge." },
    { word: "Answer", meaning: "उत्तर", sentence: "Write the correct answer." },
    { word: "Question", meaning: "प्रश्न", sentence: "Ask questions freely." },
    { word: "Success", meaning: "यश", sentence: "Success comes with effort." },
    { word: "Failure", meaning: "अपयश", sentence: "Failure teaches lessons." },
    { word: "Motivation", meaning: "प्रेरणा", sentence: "Stay motivated always." },
  ],

  College: [
    { word: "Project", meaning: "प्रकल्प", sentence: "Our project is innovative." },
    { word: "Research", meaning: "संशोधन", sentence: "He is doing research." },
    { word: "Presentation", meaning: "सादरीकरण", sentence: "She gave a great presentation." },
    { word: "Seminar", meaning: "चर्चासत्र", sentence: "We attended a seminar." },
    { word: "Internship", meaning: "प्रशिक्षण", sentence: "I got an internship." },
    { word: "Degree", meaning: "पदवी", sentence: "She completed her degree." },
    { word: "Assignment", meaning: "कामगिरी", sentence: "Submit your assignment." },
    { word: "Professor", meaning: "प्राध्यापक", sentence: "The professor is strict." },
    { word: "Campus", meaning: "परिसर", sentence: "Our campus is beautiful." },
    { word: "Hostel", meaning: "वसतिगृह", sentence: "I live in hostel." },
    { word: "Lecture", meaning: "व्याख्यान", sentence: "The lecture was interesting." },
    { word: "Skill", meaning: "कौशल्य", sentence: "Develop your skills." },
    { word: "Career", meaning: "करिअर", sentence: "Choose your career wisely." },
    { word: "Interview", meaning: "मुलाखत", sentence: "Prepare for interview." },
    { word: "Placement", meaning: "नोकरी मिळणे", sentence: "Placements start soon." },
    { word: "Innovation", meaning: "नवीनता", sentence: "Innovation drives success." },
    { word: "Leadership", meaning: "नेतृत्व", sentence: "Leadership is important." },
    { word: "Teamwork", meaning: "संघकार्य", sentence: "Teamwork wins." },
    { word: "Confidence", meaning: "आत्मविश्वास", sentence: "Confidence matters." },
    { word: "Communication", meaning: "संवाद", sentence: "Improve communication." },
  ],

  Home: [
    { word: "Clean", meaning: "स्वच्छ", sentence: "Keep your room clean." },
    { word: "Help", meaning: "मदत", sentence: "Help your parents." },
    { word: "Family", meaning: "कुटुंब", sentence: "Family is everything." },
    { word: "Cook", meaning: "स्वयंपाक करणे", sentence: "She can cook well." },
    { word: "Respectful", meaning: "आदरयुक्त", sentence: "Be respectful." },
    { word: "Routine", meaning: "दिनक्रम", sentence: "Follow your routine." },
    { word: "Rest", meaning: "विश्रांती", sentence: "Take proper rest." },
    { word: "Healthy", meaning: "आरोग्यदायी", sentence: "Eat healthy food." },
    { word: "Water", meaning: "पाणी", sentence: "Drink enough water." },
    { word: "Sleep", meaning: "झोप", sentence: "Sleep early." },
    { word: "Wash", meaning: "धुणे", sentence: "Wash your hands." },
    { word: "Organize", meaning: "मांडणी करणे", sentence: "Organize your desk." },
    { word: "Care", meaning: "काळजी", sentence: "Take care of elders." },
    { word: "Love", meaning: "प्रेम", sentence: "Spread love." },
    { word: "Peace", meaning: "शांती", sentence: "Home gives peace." },
  ],

  Office: [
    { word: "Meeting", meaning: "बैठक", sentence: "We have a meeting." },
    { word: "Deadline", meaning: "अंतिम तारीख", sentence: "Follow the deadline." },
    { word: "Report", meaning: "अहवाल", sentence: "Submit the report." },
    { word: "Task", meaning: "काम", sentence: "Finish your task." },
    { word: "Manager", meaning: "व्यवस्थापक", sentence: "The manager is helpful." },
    { word: "Colleague", meaning: "सहकारी", sentence: "My colleague helped me." },
    { word: "Email", meaning: "ई-मेल", sentence: "Send an email." },
    { word: "Schedule", meaning: "वेळापत्रक", sentence: "Follow the schedule." },
    { word: "Plan", meaning: "योजना", sentence: "Make a plan." },
    { word: "Professional", meaning: "व्यावसायिक", sentence: "Be professional." },
    { word: "Team", meaning: "संघ", sentence: "Work in a team." },
    { word: "Target", meaning: "लक्ष्य", sentence: "Achieve your target." },
    { word: "Performance", meaning: "कामगिरी", sentence: "Improve performance." },
    { word: "Promotion", meaning: "पदोन्नती", sentence: "He got promotion." },
    { word: "Salary", meaning: "पगार", sentence: "Salary credited today." },
  ],

  Anywhere: [
    { word: "Polite", meaning: "नम्र", sentence: "Be polite always." },
    { word: "Honest", meaning: "प्रामाणिक", sentence: "Be honest." },
    { word: "Kind", meaning: "दयाळू", sentence: "Be kind to all." },
    { word: "Brave", meaning: "धाडसी", sentence: "Be brave." },
    { word: "Smart", meaning: "हुशार", sentence: "Work smart." },
    { word: "Positive", meaning: "सकारात्मक", sentence: "Think positive." },
    { word: "Strong", meaning: "मजबूत", sentence: "Stay strong." },
    { word: "Calm", meaning: "शांत", sentence: "Stay calm." },
    { word: "Careful", meaning: "सावध", sentence: "Be careful." },
    { word: "Creative", meaning: "सर्जनशील", sentence: "Be creative." },
    { word: "Patient", meaning: "संयमी", sentence: "Be patient." },
    { word: "Helpful", meaning: "मदतीचा", sentence: "Be helpful." },
    { word: "Friendly", meaning: "मैत्रीपूर्ण", sentence: "Be friendly." },
    { word: "Confident", meaning: "आत्मविश्वासी", sentence: "Be confident." },
    { word: "Grateful", meaning: "कृतज्ञ", sentence: "Be grateful." },
  ],
  Market: [
  { word: "Buy", meaning: "खरेदी करणे", sentence: "I want to buy fruits." },
  { word: "Sell", meaning: "विकणे", sentence: "He sells vegetables." },
  { word: "Price", meaning: "किंमत", sentence: "What is the price?" },
  { word: "Cheap", meaning: "स्वस्त", sentence: "This is cheap." },
  { word: "Expensive", meaning: "महाग", sentence: "This is expensive." },
  { word: "Shop", meaning: "दुकान", sentence: "The shop is open." },
  { word: "Market", meaning: "बाजार", sentence: "Go to the market." },
  { word: "Change", meaning: "सुटे पैसे", sentence: "Give me change." },
  { word: "Fresh", meaning: "ताजे", sentence: "Fresh vegetables." },
  { word: "Quality", meaning: "गुणवत्ता", sentence: "Good quality." },
],
Travel: [
  { word: "Bus", meaning: "बस", sentence: "I go by bus." },
  { word: "Train", meaning: "रेल्वे", sentence: "The train is late." },
  { word: "Ticket", meaning: "तिकीट", sentence: "Buy a ticket." },
  { word: "Station", meaning: "स्थानक", sentence: "Reach the station." },
  { word: "Journey", meaning: "प्रवास", sentence: "Have a safe journey." },
  { word: "Hotel", meaning: "हॉटेल", sentence: "Stay in a hotel." },
  { word: "Guide", meaning: "मार्गदर्शक", sentence: "The guide helps us." },
  { word: "Map", meaning: "नकाशा", sentence: "Use the map." },
  { word: "Visit", meaning: "भेट देणे", sentence: "Visit new places." },
  { word: "Return", meaning: "परत येणे", sentence: "Return safely." },
],

Food: [
  { word: "Breakfast", meaning: "नाश्ता", sentence: "Eat breakfast daily." },
  { word: "Lunch", meaning: "दुपारचे जेवण", sentence: "Lunch is ready." },
  { word: "Dinner", meaning: "रात्रीचे जेवण", sentence: "Dinner is tasty." },
  { word: "Hungry", meaning: "भुकेले", sentence: "I am hungry." },
  { word: "Thirsty", meaning: "तहानले", sentence: "I am thirsty." },
  { word: "Fruit", meaning: "फळ", sentence: "Eat fruits." },
  { word: "Vegetable", meaning: "भाजी", sentence: "Vegetables are healthy." },
  { word: "Milk", meaning: "दूध", sentence: "Drink milk." },
  { word: "Water", meaning: "पाणी", sentence: "Drink water." },
  { word: "Taste", meaning: "चव", sentence: "Good taste." },
],
Health: [
  { word: "Doctor", meaning: "डॉक्टर", sentence: "Visit the doctor." },
  { word: "Medicine", meaning: "औषध", sentence: "Take medicine." },
  { word: "Exercise", meaning: "व्यायाम", sentence: "Do exercise daily." },
  { word: "Fit", meaning: "तंदुरुस्त", sentence: "Stay fit." },
  { word: "Sick", meaning: "आजारी", sentence: "He is sick." },
  { word: "Pain", meaning: "दुखणे", sentence: "I have pain." },
  { word: "Cure", meaning: "उपचार", sentence: "This cures pain." },
  { word: "Strong", meaning: "मजबूत", sentence: "Be strong." },
  { word: "Weak", meaning: "कमजोर", sentence: "Feeling weak." },
  { word: "Rest", meaning: "विश्रांती", sentence: "Take rest." },
],
Technology: [
  { word: "Mobile", meaning: "मोबाईल", sentence: "Use mobile wisely." },
  { word: "Internet", meaning: "इंटरनेट", sentence: "Internet is useful." },
  { word: "Call", meaning: "फोन करणे", sentence: "Call me later." },
  { word: "Message", meaning: "संदेश", sentence: "Send a message." },
  { word: "Video", meaning: "व्हिडिओ", sentence: "Watch video." },
  { word: "App", meaning: "अ‍ॅप", sentence: "Open the app." },
  { word: "Password", meaning: "संकेतशब्द", sentence: "Set a password." },
  { word: "Login", meaning: "प्रवेश", sentence: "Login first." },
  { word: "Download", meaning: "डाउनलोड", sentence: "Download file." },
  { word: "Upload", meaning: "अपलोड", sentence: "Upload image." },
],
Social: [
  { word: "Friend", meaning: "मित्र", sentence: "He is my friend." },
  { word: "Enemy", meaning: "शत्रू", sentence: "Avoid enemies." },
  { word: "Support", meaning: "समर्थन", sentence: "Give support." },
  { word: "Trust", meaning: "विश्वास", sentence: "Trust others." },
  { word: "Angry", meaning: "रागावले", sentence: "Don't be angry." },
  { word: "Happy", meaning: "आनंदी", sentence: "Stay happy." },
  { word: "Sad", meaning: "दुःखी", sentence: "Don't be sad." },
  { word: "Smile", meaning: "हसणे", sentence: "Smile always." },
  { word: "Fear", meaning: "भीती", sentence: "Overcome fear." },
  { word: "Hope", meaning: "आशा", sentence: "Never lose hope." },
],
LifeSkills: [
  { word: "Decision", meaning: "निर्णय", sentence: "Take right decisions." },
  { word: "Risk", meaning: "जोखीम", sentence: "Take risks." },
  { word: "Plan", meaning: "योजना", sentence: "Make a plan." },
  { word: "Goal", meaning: "ध्येय", sentence: "Set goals." },
  { word: "Time", meaning: "वेळ", sentence: "Use time wisely." },
  { word: "Money", meaning: "पैसे", sentence: "Save money." },
  { word: "Save", meaning: "जतन करणे", sentence: "Save energy." },
  { word: "Spend", meaning: "खर्च करणे", sentence: "Spend wisely." },
  { word: "Grow", meaning: "वाढणे", sentence: "Grow daily." },
  { word: "Improve", meaning: "सुधारणा", sentence: "Improve yourself." },
],

};


const DailyWords = () => {
  return (
    <div className="dailywords-container">
      <h1 className="dailywords-title">📚 Daily Life English Words 📚</h1>

      <p className="dailywords-subtitle">English – Marathi – Sentence (Learn Smartly)</p>

      {Object.entries(wordData).map(([category, words]) => (
        <div className="category-section" key={category}>
          <h2 className="category-title">{category}</h2>

          <div className="word-list">
            {words.map((item, index) => (
              <div className="word-row" key={index}>
                <span className="eng">{item.word}</span>
                <span className="divider">–</span>
                <span className="mar">{item.meaning}</span>
                <span className="divider">–</span>
                <span className="sent">{item.sentence}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DailyWords;
