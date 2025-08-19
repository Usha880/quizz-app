import React from 'react';

function NavigationButtons({
  currentQuestionIndex,
  totalQuestions,
  onNextQuestion,
  onPreviousQuestion,
}) {
  const styles = {
    container: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: "20px",
      gap: "10px",
    },
    button: {
      padding: "10px 18px",
      border: "none",
      borderRadius: "6px",
      backgroundColor: "#4caf50",
      color: "white",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "background-color 0.2s ease-in-out",
      flex: "1",
    },
    disabled: {
      backgroundColor: "#ccc",
      cursor: "not-allowed",
    },
  };

  return (
    <div style={styles.container}>
      <button
        onClick={onPreviousQuestion}
        disabled={currentQuestionIndex === 0}
        style={{
          ...styles.button,
          ...(currentQuestionIndex === 0 ? styles.disabled : {}),
        }}
      >
        Previous
      </button>
      <button
        onClick={onNextQuestion}
        disabled={currentQuestionIndex === totalQuestions - 1 && !onNextQuestion}
        style={{
          ...styles.button,
          ...(currentQuestionIndex === totalQuestions - 1 && !onNextQuestion
            ? styles.disabled
            : {}),
        }}
      >
        {currentQuestionIndex === totalQuestions - 1 ? 'Finish' : 'Next'}
      </button>
    </div>
  );
}

export default NavigationButtons;
