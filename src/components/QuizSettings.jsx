import React from 'react';

const categories = [
  { id: 9, name: 'General Knowledge' },
  { id: 18, name: 'Computer Science' },
  { id: 23, name: 'History' },
];

const difficulties = ['easy', 'medium', 'hard'];

function QuizSettings({ onStartQuiz }) {
  const [category, setCategory] = React.useState('');
  const [difficulty, setDifficulty] = React.useState('');

  const handleStart = () => {
    onStartQuiz(category, difficulty);
  };

  const styles = {
    page: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e0f7fa, #f1f8e9)",
      fontFamily: "Arial, sans-serif",
    },
    heading: {
      fontSize: "32px",
      fontWeight: "bold",
      color: "#2c3e50",
      marginBottom: "30px",
      textAlign: "center",
    },
    container: {
      maxWidth: "400px",
      width: "100%",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      backgroundColor: "#ffffff",
      textAlign: "center",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    },
    title: {
      marginBottom: "20px",
      fontSize: "22px",
      color: "#333",
      fontWeight: "600",
    },
    select: {
      width: "100%",
      padding: "10px",
      margin: "10px 0",
      borderRadius: "6px",
      border: "1px solid #444",
      fontSize: "16px",
      outline: "none",
      backgroundColor: "#000",   // black background
      color: "#fff",             // white text
      cursor: "pointer",
    },
    button: {
      marginTop: "15px",
      padding: "10px 16px",
      fontSize: "16px",
      fontWeight: "bold",
      border: "none",
      borderRadius: "6px",
      backgroundColor: "#4caf50",
      color: "white",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>React Quiz Application</h1>

      <div style={styles.container}>
        <h2 style={styles.title}>Quiz Settings</h2>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.select}
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          style={styles.select}
        >
          <option value="">Select Difficulty</option>
          {difficulties.map((diff) => (
            <option key={diff} value={diff}>
              {diff.charAt(0).toUpperCase() + diff.slice(1)}
            </option>
          ))}
        </select>

        <button style={styles.button} onClick={handleStart}>
          Start Quiz
        </button>
      </div>
    </div>
  );
}

export default QuizSettings;
