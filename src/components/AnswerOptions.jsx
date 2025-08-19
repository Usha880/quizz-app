import React from 'react';

function AnswerOptions({ options, selectedAnswer, onAnswerSelect }) {
  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      marginTop: "15px"
    },
    label: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      padding: "10px 14px",
      border: "1px solid #444",
      borderRadius: "8px",
      cursor: "pointer",
      transition: "all 0.2s ease-in-out",
      fontSize: "16px",
      backgroundColor: "#000",  // black background
      color: "#fff",            // white text
    },
    input: {
      transform: "scale(1.2)",
      accentColor: "#4caf50"
    }
  };

  return (
    <div style={styles.container}>
      {options.map((option, index) => (
        <label key={index} style={styles.label}>
          <input
            type="radio"
            name="answer"
            value={option}
            checked={selectedAnswer === option}
            onChange={() => onAnswerSelect(option)}
            style={styles.input}
          />
          {option}
        </label>
      ))}
    </div>
  );
}

export default AnswerOptions;
