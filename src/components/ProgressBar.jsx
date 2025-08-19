import React from 'react';

function ProgressBar({ current, total }) {
  const percentage = (current / total) * 100;

  const styles = {
    container: {
      width: "100%",
      backgroundColor: "#eee",
      borderRadius: "8px",
      overflow: "hidden",
      position: "relative",
      margin: "20px 0",
      height: "24px",
    },
    progress: {
      height: "100%",
      width: `${percentage}%`,
      backgroundColor: "#4caf50",
      transition: "width 0.3s ease-in-out",
    },
    label: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      fontWeight: "bold",
      fontSize: "14px",
      color: "#fff",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.progress}></div>
      <span style={styles.label}>
        {current} / {total}
      </span>
    </div>
  );
}

export default ProgressBar;
