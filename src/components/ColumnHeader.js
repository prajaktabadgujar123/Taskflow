import React, { useState } from "react";
import { Edit3, Trash2, Plus } from "lucide-react";
import {
  ColumnHeader as ColumnHeaderStyled,
  ColumnTitle,
  TaskCount,
  AddButton,
  ActionButton,
} from "../styles/StyledComponents";

const ColumnHeader = ({
  column,
  addTask,
  renameColumn,
  deleteColumn,
  canDelete = true,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);

  console.log(
    "ColumnHeader render - canDelete:",
    canDelete,
    "column:",
    column.title
  );

  const handleRename = () => {
    if (editTitle.trim() && editTitle !== column.title) {
      renameColumn(column.id, editTitle.trim());
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleRename();
    } else if (e.key === "Escape") {
      setEditTitle(column.title);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    console.log("Delete button clicked for column:", column.id, column.title);
    console.log("deleteColumn function:", deleteColumn);

    // Simple test - just alert to see if the function is called
    alert(`Delete clicked for: ${column.title}`);

    if (
      window.confirm(
        `Are you sure you want to delete "${column.title}"? All tasks in this column will be lost.`
      )
    ) {
      console.log("Confirmation accepted, calling deleteColumn");
      try {
        deleteColumn(column.id);
        console.log("deleteColumn called successfully");
      } catch (error) {
        console.error("Error calling deleteColumn:", error);
      }
    } else {
      console.log("Delete cancelled by user");
    }
  };

  return (
    <ColumnHeaderStyled>
      <div>
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleRename}
            onKeyDown={handleKeyPress}
            autoFocus
            style={{
              fontSize: "1.2rem",
              fontWeight: "600",
              border: "none",
              background: "transparent",
              color: "#333",
              outline: "none",
              borderBottom: "2px solid #667eea",
              padding: "0",
              margin: "0",
            }}
          />
        ) : (
          <ColumnTitle
            onClick={() => setIsEditing(true)}
            style={{ cursor: "pointer" }}
            title="Click to rename"
          >
            {column.title}
          </ColumnTitle>
        )}
        <TaskCount>{column.tasks.length}</TaskCount>
      </div>
      <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
        <AddButton onClick={() => addTask(column.id)}>
          <Plus size={16} />
          Add Task
        </AddButton>
        <ActionButton onClick={() => setIsEditing(true)} title="Rename column">
          <Edit3 size={14} />
        </ActionButton>
        {canDelete && (
          <ActionButton
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleDelete();
            }}
            title="Delete column"
            style={{ color: "#ff6b6b" }}
          >
            <Trash2 size={14} />
          </ActionButton>
        )}
      </div>
    </ColumnHeaderStyled>
  );
};

export default ColumnHeader;
