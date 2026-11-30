import { useState } from 'react';
import './App.css';

const questions = [
  {
    question: "What is React?",
    options: [
      "Programming Language",
      "JavaScript Library",
      "Database",
      "Operating System"
    ],
    answer: "JavaScript Library"
  },
  {
    question: "Which Hook is used to manage state?",
    options: [
      "useEffect",
      "useState",
      "useRef",
      "useContext"
    ],
    answer: "useState"
  },
  {
    question: "What does JSX stand for?",
    options: [
      "JavaScript XML",
      "Java Syntax Extension",
      "JSON XML",
      "JavaScript Execution"
    ],
    answer: "JavaScript XML"
  },
  {
    question: "Which event is used to handle button clicks?",
    options: [
      "onChange",
      "onSubmit",
      "onClick",
      "onLoad"
    ],
    answer: "onClick"
  },
  {
    question: "What is used to pass data from a parent to a child component?",
    options: [
      "State",
      "Props",
      "CSS",
      "Router"
    ],
    answer: "Props"
  }
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  function handleNext() {
    if (selectedAnswer === "") {
      alert("Please select an answer");
      return;
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer("");
    } else {
      setShowResult(true);
    }
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setScore(0);
    setShowResult(false);
  }

  return (
    <div className="quiz-container">
      <h1>Quiz Master</h1>

      {showResult ? (
        <div className="result">
          <h2>Quiz Completed!</h2>

          <h3>
            Your Score: {score} / {questions.length}
          </h3>

          <p>
            Percentage: {(score / questions.length) * 100}%
          </p>

          <button onClick={restartQuiz}>
            Restart Quiz
          </button>
        </div>
      ) : (
        <div>
          <p className="question-number">
            Question {currentQuestion + 1} of {questions.length}
          </p>

          <h2>
            {questions[currentQuestion].question}
          </h2>

          {questions[currentQuestion].options.map((option) => (
            <div className="option" key={option}>
              <label>
                <input
                  type="radio"
                  name="answer"
                  value={option}
                  checked={selectedAnswer === option}
                  onChange={(event) =>
                    setSelectedAnswer(event.target.value)
                  }
                />
                {option}
              </label>
            </div>
          ))}

          <button onClick={handleNext}>
            {currentQuestion === questions.length - 1
              ? "Submit Quiz"
              : "Next Question"}
          </button>
        </div>
      )}
    </div>
  );
}

export default App;