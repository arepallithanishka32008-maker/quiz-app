
import { useEffect, useMemo, useState } from "react";
import "./App.css";

const quizData = {
  React: [
    {
      question: "What is React?",
      options: ["A database", "A JavaScript library", "An operating system", "A programming language"],
      answer: 1,
      difficulty: "Easy",
      explanation: "React is a JavaScript library used to build user interfaces."
    },
    {
      question: "Which hook is used to manage state?",
      options: ["useEffect", "useRef", "useState", "useMemo"],
      answer: 2,
      difficulty: "Easy",
      explanation: "useState allows a functional component to store and update state."
    },
    {
      question: "What is JSX?",
      options: ["Java XML", "JavaScript XML", "JSON XML", "A CSS framework"],
      answer: 1,
      difficulty: "Easy",
      explanation: "JSX is a syntax extension that lets you write HTML-like markup in JavaScript."
    },
    {
      question: "Which method is commonly used to render a list?",
      options: ["filter()", "map()", "push()", "join()"],
      answer: 1,
      difficulty: "Medium",
      explanation: "map() creates a new array by applying a function to each item."
    },
    {
      question: "What is the purpose of useEffect?",
      options: ["To style components", "To handle side effects", "To create routes", "To define HTML"],
      answer: 1,
      difficulty: "Medium",
      explanation: "useEffect is used for side effects such as fetching data or setting up subscriptions."
    },
    {
      question: "What prop helps React identify list items uniquely?",
      options: ["id", "key", "value", "index"],
      answer: 1,
      difficulty: "Hard",
      explanation: "The key prop helps React identify which list items have changed."
    }
  ],

  Java: [
    {
      question: "Which keyword is used to create a class in Java?",
      options: ["function", "class", "define", "new"],
      answer: 1,
      difficulty: "Easy",
      explanation: "The class keyword is used to declare a class in Java."
    },
    {
      question: "Which method is the entry point of a Java program?",
      options: ["start()", "run()", "main()", "execute()"],
      answer: 2,
      difficulty: "Easy",
      explanation: "Java applications commonly begin execution from the main() method."
    },
    {
      question: "Which data type stores true or false?",
      options: ["int", "char", "boolean", "float"],
      answer: 2,
      difficulty: "Easy",
      explanation: "The boolean data type stores either true or false."
    },
    {
      question: "Which keyword is used for inheritance?",
      options: ["implements", "extends", "inherits", "superclass"],
      answer: 1,
      difficulty: "Medium",
      explanation: "A Java class uses extends to inherit from another class."
    },
    {
      question: "Which concept allows the same method name with different parameters?",
      options: ["Overriding", "Overloading", "Inheritance", "Encapsulation"],
      answer: 1,
      difficulty: "Medium",
      explanation: "Method overloading means defining methods with the same name but different parameter lists."
    },
    {
      question: "Which keyword prevents a class from being inherited?",
      options: ["static", "private", "final", "protected"],
      answer: 2,
      difficulty: "Hard",
      explanation: "A class declared final cannot be extended by another class."
    }
  ],

  Python: [
    {
      question: "Which symbol is used for comments in Python?",
      options: ["//", "#", "/*", "--"],
      answer: 1,
      difficulty: "Easy",
      explanation: "A single-line Python comment begins with #."
    },
    {
      question: "Which function displays output in Python?",
      options: ["echo()", "display()", "print()", "show()"],
      answer: 2,
      difficulty: "Easy",
      explanation: "The print() function displays output."
    },
    {
      question: "Which data type stores multiple values in an ordered collection?",
      options: ["list", "int", "bool", "float"],
      answer: 0,
      difficulty: "Easy",
      explanation: "A list stores multiple items in an ordered and changeable collection."
    },
    {
      question: "Which keyword defines a function?",
      options: ["function", "fun", "def", "method"],
      answer: 2,
      difficulty: "Medium",
      explanation: "The def keyword is used to define a function in Python."
    },
    {
      question: "Which operator is used for exponentiation?",
      options: ["^", "**", "//", "%"],
      answer: 1,
      difficulty: "Medium",
      explanation: "The ** operator raises a number to a power."
    },
    {
      question: "What does len() return?",
      options: ["The data type", "The length", "The memory address", "The index"],
      answer: 1,
      difficulty: "Hard",
      explanation: "len() returns the number of items in a sequence or collection."
    }
  ],

  HTML: [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyperlinks Text Management Language",
        "Home Tool Markup Language"
      ],
      answer: 0,
      difficulty: "Easy",
      explanation: "HTML stands for HyperText Markup Language."
    },
    {
      question: "Which tag creates a hyperlink?",
      options: ["<p>", "<a>", "<img>", "<h1>"],
      answer: 1,
      difficulty: "Easy",
      explanation: "The a tag creates a hyperlink using the href attribute."
    },
    {
      question: "Which tag is used to display an image?",
      options: ["<image>", "<picture>", "<img>", "<src>"],
      answer: 2,
      difficulty: "Easy",
      explanation: "The img tag is used to embed an image in a web page."
    },
    {
      question: "Which attribute provides alternative text for an image?",
      options: ["src", "href", "alt", "title"],
      answer: 2,
      difficulty: "Medium",
      explanation: "The alt attribute provides alternative text for an image."
    },
    {
      question: "Which HTML element is used for an unordered list?",
      options: ["<ol>", "<ul>", "<li>", "<list>"],
      answer: 1,
      difficulty: "Medium",
      explanation: "The ul element creates an unordered list."
    },
    {
      question: "Which tag defines a table row?",
      options: ["<td>", "<th>", "<tr>", "<table-row>"],
      answer: 2,
      difficulty: "Hard",
      explanation: "The tr element defines a row in an HTML table."
    }
  ]
};

const subjects = Object.keys(quizData);

function App() {
  const [screen, setScreen] = useState("home");
  const [student, setStudent] = useState("");
  const [subject, setSubject] = useState("React");
  const [difficulty, setDifficulty] = useState("All");
  const [darkMode, setDarkMode] = useState(false);

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [reviewFilter, setReviewFilter] = useState("All");

  const [bestScores, setBestScores] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("quizBestScores")) || {};
    } catch {
      return {};
    }
  });

  const selectedQuestions = useMemo(() => {
    const allQuestions = quizData[subject];

    if (difficulty === "All") {
      return allQuestions;
    }

    return allQuestions.filter(
      (question) => question.difficulty === difficulty
    );
  }, [subject, difficulty]);

  const total = questions.length;
  const answeredCount = Object.keys(answers).length;
  const score = questions.reduce(
    (totalScore, question, index) =>
      totalScore + (answers[index] === question.answer ? 1 : 0),
    0
  );

  const percentage = total ? Math.round((score / total) * 100) : 0;
  const currentQuestion = questions[current];

  const progress = total ? (answeredCount / total) * 100 : 0;

  function startQuiz() {
    if (!student.trim()) {
      alert("Please enter your name first.");
      return;
    }

    const newQuestions = selectedQuestions.map((question) => ({ ...question }));

    if (newQuestions.length === 0) {
      alert("No questions available for this selection.");
      return;
    }

    setQuestions(newQuestions);
    setAnswers({});
    setMarked([]);
    setCurrent(0);
    setTimeLeft(newQuestions.length * 60);
    setScreen("quiz");
  }

  function chooseAnswer(optionIndex) {
    setAnswers((previous) => ({
      ...previous,
      [current]: optionIndex
    }));
  }

  function toggleMark() {
    setMarked((previous) =>
      previous.includes(current)
        ? previous.filter((item) => item !== current)
        : [...previous, current]
    );
  }

  function finishQuiz() {
    const finalScore = questions.reduce(
      (totalScore, question, index) =>
        totalScore + (answers[index] === question.answer ? 1 : 0),
      0
    );

    const finalPercentage = Math.round((finalScore / questions.length) * 100);
    const scoreKey = `${subject}-${difficulty}`;

    const updatedScores = {
      ...bestScores,
      [scoreKey]: Math.max(bestScores[scoreKey] || 0, finalPercentage)
    };

    setBestScores(updatedScores);
    localStorage.setItem("quizBestScores", JSON.stringify(updatedScores));
    setScreen("result");
  }

  function restartQuiz() {
    setAnswers({});
    setMarked([]);
    setCurrent(0);
    setQuestions([]);
    setScreen("home");
  }

  useEffect(() => {
    if (screen !== "quiz") return;

    if (timeLeft <= 0) {
      finishQuiz();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [screen, timeLeft]);

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  }

  function getPerformance() {
    if (percentage >= 80) return "Excellent work!";
    if (percentage >= 60) return "Good job! Keep practising.";
    if (percentage >= 40) return "You are improving. Keep going!";
    return "Keep learning and try again!";
  }

  const scoreKey = `${subject}-${difficulty}`;
  const bestScore = bestScores[scoreKey] || 0;

  const reviewQuestions = questions
    .map((question, index) => ({ ...question, index }))
    .filter((question) => {
      if (reviewFilter === "Correct") {
        return answers[question.index] === question.answer;
      }

      if (reviewFilter === "Incorrect") {
        return (
          answers[question.index] !== undefined &&
          answers[question.index] !== question.answer
        );
      }

      if (reviewFilter === "Unanswered") {
        return answers[question.index] === undefined;
      }

      return true;
    });

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">Q</span>
          <span>Quiz Master <b>Pro</b></span>
        </div>

        <button
          className="theme-button"
          onClick={() => setDarkMode((previous) => !previous)}
        >
          {darkMode ? "☀ Light mode" : "☾ Dark mode"}
        </button>
      </header>

      <main className="main-content">
        {screen === "home" && (
          <section className="home-card">
            <div className="hero-icon">✦</div>
            <p className="eyebrow">LEARN • PRACTISE • IMPROVE</p>
            <h1>Welcome to Quiz Master</h1>
            <p className="subtitle">
              Test your knowledge, track your progress and improve your skills.
            </p>

            <div className="form-group">
              <label>Student name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={student}
                onChange={(event) => setStudent(event.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Select subject</label>
              <div className="subject-grid">
                {subjects.map((item) => (
                  <button
                    key={item}
                    className={`subject-button ${
                      subject === item ? "selected" : ""
                    }`}
                    onClick={() => setSubject(item)}
                  >
                    <span>
                      {item === "React"
                        ? "⚛"
                        : item === "Java"
                        ? "☕"
                        : item === "Python"
                        ? "🐍"
                        : "🌐"}
                    </span>
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Choose difficulty</label>
              <select
                value={difficulty}
                onChange={(event) => setDifficulty(event.target.value)}
              >
                <option value="All">All levels</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="quiz-info">
              <div>
                <strong>{selectedQuestions.length}</strong>
                <span>Questions</span>
              </div>
              <div>
                <strong>{selectedQuestions.length} min</strong>
                <span>Time limit</span>
              </div>
              <div>
                <strong>{bestScore}%</strong>
                <span>Best score</span>
              </div>
            </div>

            <button className="primary-button" onClick={startQuiz}>
              Start quiz <span>→</span>
            </button>

            <p className="small-note">
              Your best score is saved in this browser.
            </p>
          </section>
        )}

        {screen === "quiz" && currentQuestion && (
          <section className="quiz-layout">
            <div className="quiz-heading">
              <div>
                <p className="eyebrow">{subject} QUIZ</p>
                <h1>Hello, {student}!</h1>
                <p className="subtitle">Answer the questions carefully.</p>
              </div>

              <div className={`timer ${timeLeft <= 30 ? "warning" : ""}`}>
                <span>◷</span>
                {formatTime(timeLeft)}
              </div>
            </div>

            <div className="progress-card">
              <div className="progress-label">
                <span>Answered questions</span>
                <b>{answeredCount} / {total}</b>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="quiz-columns">
              <div className="question-card">
                <div className="question-meta">
                  <span>Question {current + 1} of {total}</span>
                  <span className="difficulty-tag">
                    {currentQuestion.difficulty}
                  </span>
                </div>

                <h2>{currentQuestion.question}</h2>

                <div className="options-list">
                  {currentQuestion.options.map((option, index) => (
                    <button
                      key={index}
                      className={`option-button ${
                        answers[current] === index ? "chosen" : ""
                      }`}
                      onClick={() => chooseAnswer(index)}
                    >
                      <span className="option-letter">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span>{option}</span>
                      {answers[current] === index && (
                        <span className="option-check">✓</span>
                      )}
                    </button>
                  ))}
                </div>

                <button
                  className={`mark-button ${
                    marked.includes(current) ? "marked" : ""
                  }`}
                  onClick={toggleMark}
                >
                  {marked.includes(current)
                    ? "★ Marked for review"
                    : "☆ Mark for review"}
                </button>

                <div className="question-actions">
                  <button
                    className="secondary-button"
                    disabled={current === 0}
                    onClick={() => setCurrent((previous) => previous - 1)}
                  >
                    ← Previous
                  </button>

                  {current < total - 1 ? (
                    <button
                      className="primary-button next-button"
                      onClick={() => setCurrent((previous) => previous + 1)}
                    >
                      Next →
                    </button>
                  ) : (
                    <button
                      className="primary-button next-button"
                      onClick={() => {
                        if (
                          window.confirm("Are you sure you want to submit?")
                        ) {
                          finishQuiz();
                        }
                      }}
                    >
                      Submit quiz
                    </button>
                  )}
                </div>
              </div>

              <aside className="navigator-card">
                <h3>Question navigator</h3>
                <p className="navigator-help">
                  Select a number to move to that question.
                </p>

                <div className="number-grid">
                  {questions.map((_, index) => (
                    <button
                      key={index}
                      className={[
                        "number-button",
                        current === index ? "active" : "",
                        answers[index] !== undefined ? "answered" : "",
                        marked.includes(index) ? "marked-number" : ""
                      ].join(" ")}
                      onClick={() => setCurrent(index)}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                <div className="legend">
                  <span><i className="legend-dot answered-dot" /> Answered</span>
                  <span><i className="legend-dot" /> Not answered</span>
                  <span><i className="legend-dot marked-dot" /> Review</span>
                </div>

                <div className="navigator-summary">
                  <div>
                    <span>Answered</span>
                    <b>{answeredCount}</b>
                  </div>
                  <div>
                    <span>Remaining</span>
                    <b>{total - answeredCount}</b>
                  </div>
                  <div>
                    <span>For review</span>
                    <b>{marked.length}</b>
                  </div>
                </div>

                <button
                  className="submit-link"
                  onClick={() => {
                    if (window.confirm("Submit your quiz now?")) {
                      finishQuiz();
                    }
                  }}
                >
                  Finish and submit quiz
                </button>
              </aside>
            </div>
          </section>
        )}

        {screen === "result" && (
          <section className="result-card">
            <div className="result-icon">
              {percentage >= 60 ? "🏆" : "📘"}
            </div>
            <p className="eyebrow">QUIZ COMPLETED</p>
            <h1>Well done, {student}!</h1>
            <p className="subtitle">{getPerformance()}</p>

            <div className="score-circle">
              <strong>{percentage}%</strong>
              <span>Your score</span>
            </div>

            <div className="result-stats">
              <div>
                <strong>{score}</strong>
                <span>Correct</span>
              </div>
              <div>
                <strong>{total - score}</strong>
                <span>Incorrect / skipped</span>
              </div>
              <div>
                <strong>{bestScores[scoreKey] || percentage}%</strong>
                <span>Best score</span>
              </div>
            </div>

            <div className="result-actions">
              <button
                className="primary-button"
                onClick={() => setScreen("review")}
              >
                Review answers
              </button>
              <button className="secondary-button" onClick={restartQuiz}>
                Try another quiz
              </button>
            </div>
          </section>
        )}

        {screen === "review" && (
          <section className="review-page">
            <div className="review-heading">
              <div>
                <p className="eyebrow">YOUR PERFORMANCE</p>
                <h1>Answer review</h1>
                <p className="subtitle">
                  Check your answers and read the explanations.
                </p>
              </div>
              <button className="secondary-button" onClick={() => setScreen("result")}>
                Back to result
              </button>
            </div>

            <div className="review-filters">
              {["All", "Correct", "Incorrect", "Unanswered"].map((filter) => (
                <button
                  key={filter}
                  className={reviewFilter === filter ? "filter-active" : ""}
                  onClick={() => setReviewFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            {reviewQuestions.length === 0 && (
              <div className="empty-state">No questions in this category.</div>
            )}

            {reviewQuestions.map((question) => {
              const userAnswer = answers[question.index];
              const isCorrect = userAnswer === question.answer;

              return (
                <article className="review-card" key={question.index}>
                  <div className="review-card-top">
                    <span>Question {question.index + 1}</span>
                    <span className={isCorrect ? "correct-label" : "wrong-label"}>
                      {userAnswer === undefined
                        ? "Not answered"
                        : isCorrect
                        ? "Correct"
                        : "Incorrect"}
                    </span>
                  </div>

                  <h3>{question.question}</h3>

                  <p>
                    Your answer:{" "}
                    <b>
                      {userAnswer === undefined
                        ? "Not answered"
                        : question.options[userAnswer]}
                    </b>
                  </p>

                  <p>
                    Correct answer:{" "}
                    <b>{question.options[question.answer]}</b>
                  </p>

                  <div className="explanation">
                    <b>Explanation:</b> {question.explanation}
                  </div>
                </article>
              );
            })}

            <button className="primary-button review-restart" onClick={restartQuiz}>
              Start a new quiz
            </button>
          </section>
        )}
      </main>

      <footer className="footer">
        Quiz Master Pro · Practice makes progress
      </footer>
    </div>
  );
}

export default App;
