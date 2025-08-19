import React, { useState } from "react";

function ScoreDisplay({ score, total, correctAnswers, onRestart }) {
  const [showFeedbackBox, setShowFeedbackBox] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [showCorrect, setShowCorrect] = useState(false);

  const handleFeedbackSubmit = () => {
    alert(`Thank you for your feedback: ${feedback}`);
    setFeedback("");
    setShowFeedbackBox(false);
  };

  return (
    <div className="score-display" style={styles.container}>
      <h2 style={styles.heading}>🎉 Quiz Completed!</h2>
      <p style={styles.score}>Your score: {score} out of {total}</p>
      <p style={styles.percentage}>
        Percentage: {((score / total) * 100).toFixed(2)}%
      </p>

      {/* Show Correct Answers */}
      {showCorrect && (
        <div style={styles.answersBox}>
          <h3 style={{ color: "#000" }}>✅ Correct Answers:</h3>
          <ul style={{ color: "#000" }}>
            {correctAnswers &&
              correctAnswers.map((ans, index) => (
                <li key={index}>{ans}</li>
              ))}
          </ul>
        </div>
      )}

      {/* Action Buttons inside box */}
      <div style={styles.buttonGroup}>
        <button style={styles.primaryBtn} onClick={onRestart}>
          🔄 Restart Quiz
        </button>

        <button
          style={styles.secondaryBtn}
          onClick={() => setShowCorrect(!showCorrect)}
        >
          📖 {showCorrect ? "Hide Correct Answers" : "Show Correct Answers"}
        </button>

        {!showFeedbackBox ? (
          <button
            style={styles.feedbackBtn}
            onClick={() => setShowFeedbackBox(true)}
          >
            💬 Give Feedback
          </button>
        ) : (
          <div style={styles.feedbackBox}>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Write your feedback here..."
              style={styles.textarea}
            />
            <div>
              <button style={styles.submitBtn} onClick={handleFeedbackSubmit}>
                Submit
              </button>
              <button
                style={styles.cancelBtn}
                onClick={() => setShowFeedbackBox(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    border: "2px solid #ccc",
    borderRadius: "10px",
    backgroundColor: "#f9f9f9",
    width: "450px",
    margin: "auto",
    marginTop: "40px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
  },
  heading: { color: "#333" },
  score: { fontSize: "18px", fontWeight: "bold", color: "#000" },
  percentage: { color: "green", fontWeight: "bold" },
  answersBox: {
    marginTop: "20px",
    textAlign: "left",
    background: "#fff",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  buttonGroup: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  primaryBtn: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#007bff",
    color: "white",
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "1px solid #007bff",
    background: "white",
    color: "#007bff",
    cursor: "pointer",
  },
  feedbackBtn: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "1px solid #28a745",
    background: "white",
    color: "#28a745",
    cursor: "pointer",
  },
  feedbackBox: {
    marginTop: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  textarea: {
    width: "100%",
    height: "80px",
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    color: "#000",
  },
  submitBtn: {
    padding: "6px 12px",
    background: "green",
    color: "white",
    border: "none",
    borderRadius: "6px",
    marginRight: "10px",
    cursor: "pointer",
  },
  cancelBtn: {
    padding: "6px 12px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default ScoreDisplay;
