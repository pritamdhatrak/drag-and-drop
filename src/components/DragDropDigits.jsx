import React, { useState, useRef } from "react";

const initialDigits = [0,1,2,3,4,5,6,7,8,9];

export default function DragDropDigits() {
  const [digits, setDigits] = useState(initialDigits);
  const dragItemIndex = useRef(null);
  const dragOverItemIndex = useRef(null);

  const handleDragStart = (index) => {
    dragItemIndex.current = index;
  };

  const handleDragEnter = (index) => {
    dragOverItemIndex.current = index;
  };

  const handleDragEnd = () => {
    const newDigits = [...digits];
    const draggedItem = newDigits[dragItemIndex.current];
    newDigits.splice(dragItemIndex.current, 1);
    newDigits.splice(dragOverItemIndex.current, 0, draggedItem);
    setDigits(newDigits);
    dragItemIndex.current = null;
    dragOverItemIndex.current = null;
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Drag & Drop Digits</h1>
      <p style={styles.description}>Drag the boxes to reorder the digits 0–9.</p>
      <div style={styles.grid}>
        {digits.map((digit, index) => (
          <div
            key={digit}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragEnter={() => handleDragEnter(index)}
            onDragEnd={handleDragEnd}
            style={styles.digitBox}
            data-testid={`digit-${digit}`}
          >
            {digit}
          </div>
        ))}
      </div>
      <p style={styles.tip}>
        Tip: Try reordering to make{" "}
        <code style={styles.code}>0123456789</code> or reverse it!
      </p>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "10px",
    boxShadow: "0 0 15px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "fit-content",
    margin: "auto",
    marginTop: "5rem",
  },
  title: {
    margin: 0,
    fontWeight: "bold",
    fontSize: "1.5rem",
  },
  description: {
    marginTop: "0.25rem",
    marginBottom: "1.5rem",
    fontSize: "0.9rem",
    color: "#555",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 60px)",
    gridTemplateRows: "repeat(2, 60px)",
    gap: "1rem",
    justifyContent: "center",
  },
  digitBox: {
    border: "1.5px dashed #ccc",
    borderRadius: "8px",
    fontWeight: "bold",
    fontSize: "1.5rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "grab",
    userSelect: "none",
    backgroundColor: "white",
  },
  tip: {
    marginTop: "1.5rem",
    fontSize: "0.8rem",
    color: "#666",
  },
  code: {
    backgroundColor: "#e0e0e0",
    borderRadius: "3px",
    padding: "0 4px",
    fontFamily: "monospace",
  },
};
