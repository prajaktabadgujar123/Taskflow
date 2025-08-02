import React, { useState } from "react";
import { Plus } from "lucide-react";
import { Column as ColumnStyled, AddButton } from "../styles/StyledComponents";

const AddColumn = ({ addColumn }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [columnTitle, setColumnTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (columnTitle.trim()) {
      addColumn(columnTitle.trim());
      setColumnTitle("");
      setIsAdding(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    } else if (e.key === "Escape") {
      setColumnTitle("");
      setIsAdding(false);
    }
  };

  if (isAdding) {
    return (
      <ColumnStyled>
        <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
          <input
            type="text"
            value={columnTitle}
            onChange={(e) => setColumnTitle(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={() => {
              if (!columnTitle.trim()) {
                setIsAdding(false);
                setColumnTitle("");
              }
            }}
            placeholder="Enter column title..."
            autoFocus
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "6px",
              fontSize: "1rem",
              outline: "none",
              borderColor: "#667eea",
            }}
          />
          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "10px",
              justifyContent: "flex-end",
            }}
          >
            <button
              type="button"
              onClick={() => {
                setIsAdding(false);
                setColumnTitle("");
              }}
              style={{
                padding: "8px 16px",
                border: "none",
                borderRadius: "6px",
                background: "#f0f0f0",
                color: "#333",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!columnTitle.trim()}
              style={{
                padding: "8px 16px",
                border: "none",
                borderRadius: "6px",
                background: columnTitle.trim() ? "#667eea" : "#ccc",
                color: "white",
                cursor: columnTitle.trim() ? "pointer" : "not-allowed",
                fontSize: "0.9rem",
              }}
            >
              Add Column
            </button>
          </div>
        </form>
      </ColumnStyled>
    );
  }

  return (
    <ColumnStyled>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100px",
          cursor: "pointer",
        }}
        onClick={() => setIsAdding(true)}
      >
        <AddButton onClick={() => setIsAdding(true)}>
          <Plus size={20} />
          Add Column
        </AddButton>
      </div>
    </ColumnStyled>
  );
};

export default AddColumn;
