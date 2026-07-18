import { useState } from "react";

const questions = [
  {
    question: "The Self-Driving Car Question: Who should decide the rule?",
    options: ["Government", "Car Manufacturer", "Car Owner", "AI itself"],
    answer: "Car Manufacturer / Car Owner"
  },
  {
    question: "The Hiring Question: AI rejects 80% resumes, fewer women get interviews. What should happen?",
    options: ["Continue using AI", "Remove AI immediately", "Audit and retrain the AI", "Ignore the issue"],
    answer: "Audit and retrain the AI"
  },
  {
    question: "The Bank Fraud Question: AI flags your transaction as fraud. What should happen next?",
    options: ["Trust AI completely", "Human review within minutes", "Wait 24 hours", "Disable the AI"],
    answer: "Human review within minutes"
  },
  {
    question: "The AI Doctor Question: AI predicts disease with 99% accuracy, doctor disagrees. Who decides?",
    options: ["Doctor", "AI", "Patient and doctor using AI as support", "Random choice"],
    answer: "Patient and doctor using AI as support"
  },
  {
    question: "The Future Workforce Question: Hire 50 employees or give AI tools to all?",
    options: ["More employees", "AI for everyone", "Combination of both", "Impossible to know"],
    answer: "Combination of both"
  }
];

function App() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }
    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setFinished(false);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>AI Ethics Quiz</h1>
      {finished ? (
        <div>
          <h2>Your Score: {score} / {questions.length}</h2>
          <button onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <div>
          <h2>{questions[current].question}</h2>
          {questions[current].options.map((opt) => (
            <button key={opt} onClick={() => handleAnswer(opt)} style={{ margin: "5px" }}>
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
